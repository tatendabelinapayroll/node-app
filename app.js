const port = process.env.PORT || 3000,
    http = require('http'),
    fs = require('fs'),
    html = fs.readFileSync('index.html');

const log = function(entry) {
    fs.appendFileSync('/tmp/sample-app.log', new Date().toISOString() + ' - ' + entry + '\n');
};

const handleSignup = function(body, res) {
    try {
        // Parse form data (assuming URL-encoded format)
        const formData = new URLSearchParams(body);
        const name = formData.get('name');
        const email = formData.get('email');

        // Server-side validation
        const errors = [];
        
        if (!name || name.trim().length === 0) {
            errors.push('Name is required');
        } else if (name.trim().length > 100) {
            errors.push('Name must be 100 characters or less');
        }

        if (!email || email.trim().length === 0) {
            errors.push('Email is required');
        } else {
            // Email format validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.trim())) {
                errors.push('Please enter a valid email address');
            }
        }

        if (errors.length > 0) {
            // Return validation errors
            const response = {
                success: false,
                message: errors.join(', ')
            };
            res.writeHead(400, 'Bad Request', {'Content-Type': 'application/json'});
            res.end(JSON.stringify(response));
            return;
        }

        // Log successful sign up attempt
        log('Sign up attempt - Name: ' + name.trim() + ', Email: ' + email.trim());

        // Return success response
        const response = {
            success: true,
            message: 'Sign up successful! Thank you for registering.'
        };
        res.writeHead(200, 'OK', {'Content-Type': 'application/json'});
        res.end(JSON.stringify(response));

    } catch (error) {
        // Handle parsing or other errors
        log('Sign up error: ' + error.message);
        const response = {
            success: false,
            message: 'An error occurred while processing your request. Please try again.'
        };
        res.writeHead(500, 'Internal Server Error', {'Content-Type': 'application/json'});
        res.end(JSON.stringify(response));
    }
};

const server = http.createServer(function (req, res) {
    if (req.method === 'POST') {
        let body = '';

        req.on('data', function(chunk) {
            body += chunk;
        });

        req.on('end', function() {
            if (req.url === '/') {
                log('Received a message.');
                res.writeHead(200, 'OK', {'Content-Type': 'text/plain'});
                res.end();
            } else if (req.url === '/scheduled') {
                log('Received task ' + req.headers['x-aws-sqsd-taskname'] + ' scheduled at ' + req.headers['x-aws-sqsd-scheduled-at']);
                res.writeHead(200, 'OK', {'Content-Type': 'text/plain'});
                res.end();
            } else if (req.url === '/signup') {
                handleSignup(body, res);
            } else {
                res.writeHead(404, 'Not Found', {'Content-Type': 'text/plain'});
                res.end('Not Found');
            }
        });
    } else {
        res.writeHead(200);
        res.write(html);
        res.end();
    }
});

// Listen on port 3000, IP defaults to 127.0.0.1
server.listen(port);

// Put a friendly message on the terminal
console.log('Server running at http://127.0.0.1:' + port + '/');
