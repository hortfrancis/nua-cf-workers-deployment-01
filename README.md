# Cloudflare Workers Deployment Workshop (01)

## 1. Create a Cloudflare account

This is _your_ account! You can use it for other projects and general fun stuff 🙂

- Go to [**dash.cloudflare.com/sign-up**](https://dash.cloudflare.com/sign-up)
  - Use your personal email (so you can keep using this account after your course ends)
  - Create a secure password, or sign up with a social [SSO](https://en.wikipedia.org/wiki/Single_sign-on) (Google/Apple/GitHub)

> [!TIP]
> A couple of general notes on password security:
>
> - Do not reuse passwords (this is the #1 way people get hacked).
> - Use a password manager to store your passwords securely (like [1Password](https://1password.com/) or [LastPass](https://www.lastpass.com/)), so you don't have to remember them all.
> - Use [multi-factor authentication (MFA)](https://en.wikipedia.org/wiki/Multi-factor_authentication) to make your accounts more secure.

## 2. Create your first Worker

- Open the Cloudflare dashboard: [**dash.cloudflare.com**](https://dash.cloudflare.com/)
  - Go to "Build" > "Compute" > "Workers & Pages"
  - Click "＋ Create application"
  - Select "🌐 Start with Hello World!"
  - You can rename the Worker if you want.
  - Click "Deploy"
- Click the link for the deployment URL in the dashboard page for your new Worker.
  - This will be `<worker>.<username>.workers.dev`
    - For example: `hello-world.mr-blob.workers.dev`
  - You should see "Hello, World!" displayed in your browser! 🎉

> [!NOTE]  
> A 'Hello, World!' is the simplest possible program you might write when learning a new technology.
>
> The aim is to output the text "Hello, World!" to the user.
> This is a nice way to verify that your software environment is set up correctly, before you start building more complex applications.
>
> More info: [Hello, world - Wikipedia](https://en.wikipedia.org/wiki/Hello,_world)

## 3. Edit your deployed Worker

- In the dashboard page for your Worker, click "</> Edit code"
  - You will see the [browser-based code editor](https://blog.cloudflare.com/improved-quick-edit/):
    - On the left is the file explorer, where you can view the actual code your worker is using.
    - On the right is a preview of what the Worker will output in the browser.
      - This is not the _deployed_ Worker! It is a preview, _before_ you deploy any changes.
- We are going to change what the Worker returns when a web request is made to it.
  - Delete the contents of `worker.js`, and replace it with the following code:

    ```javascript
    export default {
      async fetch(request, env, ctx) {
        // You can view your logs in the Observability dashboard
        console.info({ message: "Worker received a request!" });
        return new Response("Hello NUA!");
      },
    };
    ```

    - Save the changes in the editor (CTRL + S or CMD + S)
    - Refresh the page in the preview panel (on the right)
      - You should now see "Hello NUA!" displayed in the preview panel!

- We need to redeploy the Worker to make these change live:
  - Click "Deploy" (in the top-right corner of the editor)
- After deploying, visit the deployment URL (and refresh the page) to see your changes live! 🎉

> [!NOTE]  
> When you enter the deployment [URL](https://en.wikipedia.org/wiki/URL) for your Worker in the web browser's address bar,
> the browser makes an [HTTP](https://en.wikipedia.org/wiki/HTTP) GET request.
>
> After the URL is resolved by the Internet's [DNS](https://en.wikipedia.org/wiki/Domain_Name_System) system,
> Cloudflare receives the HTTP request and routes it to your deployed Worker.
>
> Then, the Worker executes whatever code you have deployed, and (presumably) returns an HTTP response to the browser.
> The browser will attempt to render the HTTP response returned by the Worker -- either as a webpage (if HTML),
> or as raw data (if some other content type).

## 4. Serve a webpage from your Worker

- In the browser-based code editor, create a new file: `index.html`.
  - This is a new, empty file.
- Copy and paste this code into `index.html`: [**step-4/index.html**](step-4/index.html)
- Copy and replace all of the existing code in `worker.js` with this code: [**step-4/worker.js**](step-4/worker.js)
- Refresh the page in the preview panel (on the right).
  - You should now see your `index.html` content displayed in the preview panel!
- Click "Deploy" (in the top-right corner of the editor) to deploy your changes.
  - After deploying, visit the deployment URL (and refresh the page) to see your `index.html` content live! 🎉

> [!NOTE]  
> Your Worker is now importing the `index.html` file and serving it as the response to incoming web requests.
>
> You have essentially created your own (extremely lightweight) web server! 😀
