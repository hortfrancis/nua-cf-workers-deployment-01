# Cloudflare Workers Deployment Workshop (01)

In this workshop, we will learn how to deploy and edit a [Cloudflare Worker](https://www.cloudflare.com/products/workers/).

This is a very simple ['full-stack'](https://en.wikipedia.org/wiki/Front_end_and_back_end) web application, with a frontend web user interface and a backend [API](https://en.wikipedia.org/wiki/API) that serves data, which the frontend then displays to the user.

An example of this project (all steps completed) can be found at [nua-cf-workers-deployment-example-01.alex-hortfrancis.workers.dev](https://nua-cf-workers-deployment-example-01.alex-hortfrancis.workers.dev/)

![Using the browser-based code editor to edit the Worker in the Cloudflare dashboard](images/0-web-editor.png)

## Prerequisites

- Only a web browser! (No local environment setup required)

## A (bad) joke

> What do software engineers and zookeepers have in common?
>
> They are both reassured by a restful apey eye.
> 🐒

## 1. Create a Cloudflare account

This is _your_ account! You can use it for other projects and general fun stuff 🙂.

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

We will create and deploy our first Cloudflare Worker, using a template.

Once this is done, you will have your own (very simple) web application running in the cloud, available at a public URL.

This means you can share the link with anyone, and they will be able to see and use your application! 🙌

- Open the Cloudflare dashboard: [**dash.cloudflare.com**](https://dash.cloudflare.com/)
  - Go to "Build" > "Compute" > "Workers & Pages" (side menu, left of screen)
  - Click "＋ Create application" (top-right of screen)
  - Select "🌐 Start with Hello World!"
  - You can rename the Worker if you want.
  - Click "Deploy" (bottom-right of screen)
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

![Worker serves "Hello, World!" in the browser](images/2-worker-serves-hello-world.png)

```mermaid
flowchart LR
    U(("User"))

    subgraph Browser["Web browser"]
        B["Hello, World!"]
    end

    subgraph Cloudflare["Cloudflare"]
        W["Cloudflare Worker"]
    end

    U -->|Visits URL| B
    B -->|HTTP request| W
    W -->|HTTP response| B
```

## 3. Edit your deployed Worker

We have our Worker deployed, but currently it is only returning the default template response ("Hello, World!").

We will now learn how to edit the code the Worker runs. We can write whatever code we want here: the Worker is totally customisable 🦾

- In the dashboard page for your Worker, click "</> Edit code" (top-right of screen)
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

![Worker serves "Hello NUA!" in the browser](images/3-worker-serves-hello-nua.png)

## 4. Serve a webpage from your Worker

Our Worker returns something different to the default template, but the browser currently only displays raw text.

We can serve an HTML page, with custom content (text) and styling (fonts, colours, layout, etc).

This means we could use our Worker as (free) hosting for our own website, if we want to! 😮

- In the browser-based code editor, open the file explorer menu (top-left of the editor), and create a new file: `index.html`
  - This is a new, empty file.
- Copy and paste this code into `index.html`: [**step-4/index.html**](step-4/index.html)
  - Remember to save (CTRL + S / CMD + S)
- Copy and replace all of the existing code in `worker.js` with this code: [**step-4/worker.js**](step-4/worker.js)
  - Remember to save (CTRL + S / CMD + S)
- Refresh the page in the preview panel (on the right).
  - You should now see your `index.html` content displayed in the preview panel!
- Click "Deploy" (in the top-right corner of the editor) to deploy your changes.
  - After deploying, visit the deployment URL (and refresh the page) to see your `index.html` content live! 🎉

> [!NOTE]  
> Your Worker is now importing the `index.html` file and serving it as the response to incoming web requests.
>
> You have essentially created your own (extremely lightweight) web server! 😀

![Worker serves HTML page in the browser](images/4-worker-serves-html-page.png)

## 5. Create a backend API

The Worker serves a custom webpage. However, the content of that webpage is ['static'](https://en.wikipedia.org/wiki/Static_web_page) (meaning it does not change unless you update the HTML file manually).

We can improve this by creating a [backend API](https://www.mindstudio.ai/blog/what-is-a-backend-explained), which serves data, 'dynamically'.

The simplest version of this is a file with the data hardcoded. However, we could also connect this backend API to a database.

- Create a new file: `data.js`
  - This file will contain the data that your backend API will serve.
- Copy and paste this code into `data.js`: [**step-5/data.js**](step-5/data.js)
  - Remember to save (CTRL + S / CMD + S)
- Copy and replace all of the existing code in `worker.js` with this code: [**step-5/worker.js**](step-5/worker.js)
  - Remember to save (CTRL + S / CMD + S)
- In the preview panel, at the end of the URL, append `/api/swans` (and press ENTER).
  - You should now see the JSON data for swans displayed in the preview panel!
- Click "Deploy" (in the top-right corner of the editor) to deploy your changes.
  - After deploying, visit the deployment URL with `/api/swans` appended (and refresh the page) to see your JSON data live! 🎉

> [!NOTE]
> Your Worker can now serve both a webpage _and_ structured data, in one deployment.
>
> The Worker checks the 'path' at the end of the URL to determine whether to serve the static HTML content or the dynamic JSON data.
>
> If we wanted to, we could add many more API endpoints to serve different types of data, or additional static HTML pages.
>
> Using the path pattern `/api/<endpoint>`, is a common convention for structuring API endpoints.
> In this instance, 'swans' are a 'resource' that the API exposes, and it is very clear that the endpoint is for retrieving information about swans.
> This approach is commonly referred to as a ['REST' API](https://cloud.google.com/discover/what-is-rest-api?hl=en) design pattern.

![Worker serves API data in the browser](images/5-worker-serves-api-data.png)

## 6. Fetch & display the data from the backend API

We have our backend API. We can fetch the data and view it in the browser.

But we want to display the data in a user-friendly way on the webpage, rather than just viewing the raw [JSON](https://en.wikipedia.org/wiki/JSON) in the browser.

We can tell the browser to fetch the data from our own backend API once the webpage has loaded. Then we can display the data in any way we want, using [JavaScript](https://en.wikipedia.org/wiki/JavaScript) to manipulate the HTML elements on the page 🧠.

- Copy and replace all of the existing code in `index.html` with this code: [**step-6/index.html**](step-6/index.html)
  - Remember to save (CTRL + S / CMD + S)
- In the preview panel, remove the `/api/swans` path from the URL (and press ENTER).
  - You should now see the returned webpage with the list of swans displayed, with their names, locations, and temperaments.
- Click "Deploy" (in the top-right corner of the editor) to deploy your changes.
  - After deploying, visit the deployment URL to see the swan registry live! 🦢

> [!NOTE]
> The webpage now dynamically fetches the swan data from your backend API and displays it in the list.
> Any changes to the data in `data.js` will be reflected on the webpage after refreshing.
>
> The webpage has a `<script>` tag added that fetches the swan data from the backend API and dynamically updates the HTML rendered by the browser to display the list of swans.
>
> The emojis are _not_ returned by the backend API; the frontend has its own rules about how to display them alongside the swan data.

![Worker serves webpage with fetched API data in the browser](images/6-worker-serves-fetched-api-data.png)

## 7. Have a play! 😀

Make the project your own! Try adding more swans, changing their attributes, or even adding new API endpoints and frontend features.

You can use Cloudflare Workers to create much more complicated full-stack web applications, if you so wish! 🐦‍⬛

### Some ideas

- Change the content of the webpage
- Change the data being served
- Add new API endpoints
- Modify the frontend to display additional swan attributes
- Experiment with different ways of presenting the swan data on the webpage

#### More advanced

- Turn the Worker into a [Git repo](https://en.wikipedia.org/wiki/Git), and edit it on your local machine (your laptop), using [Visual Studio Code](https://code.visualstudio.com/) (or another code editor).
- Set up a [React](https://react.dev/) SPA (['single-page application'](https://en.wikipedia.org/wiki/Single-page_application)) and deploy to the same Worker
- Create a [D1](https://developers.cloudflare.com/d1/) [SQLite](https://en.wikipedia.org/wiki/SQLite) database
- Create an [R2](https://www.cloudflare.com/products/r2/) bucket for cloud file storage
