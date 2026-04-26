module.exports = {
  apps: [
    {
      name: "fullscope",
      script: "build/index.js",
      env: {
        NODE_ENV: "production",

        SMTP_HOST: "smtp.gmail.com",
        SMTP_PORT: "465", // 465 SSL, 587 STARTTLS
        SMTP_USER: "rchampion@fullscope-media.com",
        SMTP_PASS: "wgqw fqfc hqyz zlav",

        BUSINESS_EMAIL: "ryan@fullscope-media.com",
        BUSINESS_PHONE: "517-220-2934",
      },
    },
  ],
};
