const fs = require('fs')
const http = require('http')

// fs.writeFileSync('hello.txt', 'Hello')
// console.log('Test')

const server = http.createServer((req, res) => {
    console.log(req)
    const reqUrl = req.url
    const resStatus = res.statusCode
    console.log(res.statusCode)
    
    if (reqUrl === '/' && resStatus === 200) {
        res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<h1>Welcome</h1>')
        res.write(`
            <form action="/create-user" method="POST">
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                >
                <button type="submit">
                    Create User
                </button>
            </form>
        `);
        res.write('</html>')

        return res.end();
    }
    else if (reqUrl === '/create-user' && req.method ==='POST') {
        const body = []
        req.on('data', chunk => {
            body.push(chunk)
        });

        req.on('end', () => {
            const parsedBody = Buffer.concat(body).toString();
            const username = parsedBody.split('=')[1];
            res.write('<h2>User created</h2>')
            console.log(`New user: ${username}`);
            console.log(`New user: ${parsedBody}`);

            // res.statusCode = 302;  // to redirect
            // res.setHeader('Location', '/');

            return res.end()
        })

    }
    else if (reqUrl === '/users' && req.method === 'POST') {
        res.write('<ul>User 1</ul>')
        res.write('<ul>User 2</ul>')
    }
    // res.end()
})

server.listen(3000)