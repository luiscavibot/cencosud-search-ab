const CACHE_HEADERS = {
	'cache-control': {
		value: 'no-store, no-cache, must-revalidate, max-age=0',
	},
	pragma: { value: 'no-cache' },
	expires: { value: '0' },
};

const CRAWLER_PATTERNS = ['bot', 'google', 'audit'];

function getCookie(req, name) {
	var c = req.cookies && req.cookies[name];
	if (!c) return null;
	if (c.multiValue && c.multiValue.length)
		return decodeURIComponent(c.multiValue[0].value);
	return c.value ? decodeURIComponent(c.value) : null;
}

async function handler(event) {
	var request = event.request;
	var headers = request.headers;
	var clientIP = event.viewer.ip || '';

	var userAgent =
		headers['user-agent'] && headers['user-agent'].value
			? headers['user-agent'].value.toLowerCase()
			: '';
	var isCrawler = false;
	for (var i = 0; i < CRAWLER_PATTERNS.length; i++) {
		if (userAgent.indexOf(CRAWLER_PATTERNS[i]) >= 0) {
			isCrawler = true;
			break;
		}
	}
	headers['x-is-crawler'] = { value: isCrawler ? 'true' : 'false' };

	var searchVariant = getCookie(request, 'search-variant');
	var finalVariant = 'v1';

	if (searchVariant) {
		finalVariant = searchVariant;
	} else {
		try {
			finalVariant = Math.random() < 0.5 ? 'v1' : 'v2';
		} catch (e) {}
	}

	headers['true-client-ip'] = { value: clientIP };
	headers['x-search-variant'] = { value: finalVariant };

	try {
		return request;
	} catch (e) {
		return request;
	}
}
