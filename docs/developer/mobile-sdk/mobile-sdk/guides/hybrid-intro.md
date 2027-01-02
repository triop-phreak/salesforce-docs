---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c7d86597360a51ab7f26c505461f87e9d1acf4d9f10be240e450c6cb06a0470
title: Creating Hybrid Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/hybrid-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d980df9b991d1929acdf334555b35b3800f5c1ccdb4c6eb35c881a857bcee863
products:
  - Mobile App
---
# Creating Hybrid Apps

Hybrid apps combine the ease of HTML5 Web app development with the power and features of the native platform. They run within a Salesforce mobile container—a native layer that translates the app into device-specific code—and define their functionality in HTML5 and JavaScript files. These apps fall into one of two categories:

- **Hybrid local**—Hybrid apps developed with the `force.js` library wrap a Web app inside the mobile container. These apps store their HTML, JavaScript, and CSS files on the device.
- **Hybrid remote** — Hybrid apps developed with Visualforce technology deliver Apex pages through the mobile container. These apps store some or all of their HTML, JavaScript, and CSS files either on the Salesforce server or on the device (at `http://localhost`).

In addition to providing HTML and JavaScript code, you also must maintain a minimal container app for your target platform. These apps are little more than native templates that you configure as necessary.



If you’re creating libraries or sample apps for use by other developers, we recommend posting your public modules in a version-controlled online repository such as GitHub ([https://github.com](https://github.com/)). For smaller examples such as snippets, GitHub provides _gist_, a low-overhead code sharing forum ([https://gist.github.com](https://gist.github.com/)).

**See Also**

- [Updating Mobile SDK Apps (5.0 and Later)](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/general-update-app.md)
