# FlareDrive

FlareDrive is a web-based file manager that allows you to manage files stored in Cloudflare R2 buckets. It provides a simple and intuitive interface for uploading, downloading, renaming, and deleting files and folders.

## Features

- File and folder management
- Drag-and-drop file uploads
- Thumbnail generation for images and videos
- S3-compatible API
- Customizable access control

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later)
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/get-started/)
- A [Cloudflare account](https://dash.cloudflare.com/sign-up)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/FlareDrive.git
   cd FlareDrive
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Create a `.dev.vars` file in the root of the project and add the following environment variables:

   ```
   AWS_ACCESS_KEY_ID=<your-aws-access-key-id>
   AWS_SECRET_ACCESS_KEY=<your-aws-secret-access-key>
   CF_ACCOUNT_ID=<your-cloudflare-account-id>
   ```

   You can find your Cloudflare account ID in the Cloudflare dashboard. You will also need to create an R2 bucket and an S3 API token with read and write permissions.

4. **Run the development server:**

   ```bash
   npm run dev
   ```

   This will start a local development server at `http://localhost:8788`.

## Configuration

### Environment Variables

- `AWS_ACCESS_KEY_ID`: Your S3 API token's access key ID.
- `AWS_SECRET_ACCESS_KEY`: Your S3 API token's secret access key.
- `CF_ACCOUNT_ID`: Your Cloudflare account ID.
- `GUEST`: A comma-separated list of paths that guest users are allowed to write to.
- `<username>:<password>`: A comma-separated list of paths that a specific user is allowed to write to. For example, `admin:password=*` would give the user "admin" with the password "password" write access to all paths.

### R2 Bucket Binding

You will need to bind an R2 bucket to the `BUCKET` variable in your `wrangler.toml` file.

```toml
[[r2_buckets]]
binding = "BUCKET"
bucket_name = "<your-bucket-name>"
```

## Usage

Once the application is running, you can access it in your web browser. You can perform the following actions:

- **Upload files:** Drag and drop files from your computer onto the file manager, or click the upload button to select files.
- **Create folders:** Click the "New Folder" button in the upload popup to create a new folder.
- **Rename files and folders:** Right-click on a file or folder and select "Rename" from the context menu.
- **Delete files and folders:** Right-click on a file or folder and select "Delete" from the context menu.
- **Copy and paste files:** Right-click on a file and select "Copy", then right-click in a different directory and select "Paste".
- **Download files:** Right-click on a file and select "Download" from the context menu.
- **Copy links:** Right-click on a file or folder and select "Copy Link" to copy a shareable link to the clipboard.

## Project Structure

```
.
├── assets/
│   ├── App.vue
│   ├── Dialog.vue
│   ├── Menu.vue
│   ├── MimeIcon.vue
│   └── UploadPopup.vue
├── functions/
│   ├── api/
│   │   ├── buckets.ts
│   │   ├── children/
│   │   │   └── [[path]].ts
│   │   └── write/
│   └── raw/
│       └── [[path]].ts
├── utils/
│   ├── auth.ts
│   ├── bucket.ts
│   └── s3.ts
├── .gitignore
├── 404.html
├── README.md
├── index.html
├── package-lock.json
├── package.json
├── robots.txt
└── tsconfig.json
```

- **`assets/`**: Contains the Vue.js components for the frontend.
- **`functions/`**: Contains the Cloudflare Workers for the backend API.
- **`utils/`**: Contains utility functions that are shared between the frontend and backend.
- **`index.html`**: The main HTML file for the application.
- **`package.json`**: The project's dependencies and scripts.
- **`wrangler.toml`**: The configuration file for the Cloudflare Worker.
```
