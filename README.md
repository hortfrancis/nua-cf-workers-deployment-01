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
