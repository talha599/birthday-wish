# Wafa's Birthday Surprise

A static birthday website built with plain HTML, CSS, and JavaScript. There is no build command or framework requirement.

## Deploy with Vercel

### GitHub import

1. Push this project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Leave the framework preset as **Other**. Leave the build command and output directory empty.
4. Click **Deploy**. Vercel serves `index.html` from the project root.

### Vercel CLI

From this project folder, run:

```sh
npx vercel
```

Follow the prompts to link or create the project. To publish the production deployment, run:

```sh
npx vercel --prod
```

## Included media

- `assets/photo1.jpg`
- `assets/photo2.jpg`
- `assets/photo3.jpg`
- `assets/birthday-video.mp4`

Google Fonts load from the internet. The page and local media are served by Vercel.
