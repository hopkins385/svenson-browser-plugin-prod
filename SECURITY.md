# Security Policy

## ⚠️ CRITICAL SECURITY WARNING

**This project is ARCHIVED and contains serious security vulnerabilities by design.**

### ❌ Known Security Issues

1. **API Keys Embedded in Build**: This extension embeds API keys directly into the built JavaScript files via Vite's environment variable system (`import.meta.env`).

2. **Client-Side Exposure**: Anyone with access to the built extension can extract the API keys by inspecting the bundle files.

3. **Not Production Ready**: This extension was never designed for production use or public distribution.

### 🚨 DO NOT USE IN PRODUCTION

- **Never deploy this extension to any web store**
- **Never distribute the built extension files**
- **Never use real/active API keys with this project**
- **Only use for local development and learning purposes**

### 🛡️ Recommended Actions

If you want to create a secure version:

1. **Move API calls to a backend service**
2. **Implement proper authentication flows**
3. **Use OAuth or similar secure authentication methods**
4. **Never embed API keys in client-side code**

### 📞 Reporting Security Issues

This repository is archived and no longer maintained. Security issues will not be addressed.

### 🔒 Best Practices for Browser Extensions

- Use content security policies
- Implement proper permission scoping
- Use secure authentication flows
- Validate all user inputs
- Never store sensitive data in local storage
- Use HTTPS for all API communications

## Disclaimer

This project is provided for educational purposes only. The maintainers are not responsible for any security breaches or misuse of API keys that may occur from using this code.
