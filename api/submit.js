module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY ||
      body.access_key ||
      'fb12ba48-1552-4fc5-a852-03bba943df8c';

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        ...body,
        access_key: accessKey
      })
    });

    const data = await response.json().catch(() => ({}));
    return res.status(response.status).json(data);
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Server error while forwarding reservation.'
    });
  }
}
