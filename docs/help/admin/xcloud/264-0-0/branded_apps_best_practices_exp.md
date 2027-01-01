---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 518fd6d8136f4af2d9799fda5c8936ec470a1f715d9446e440969de3117207ad
title: Best Practices and Rejection Handling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_best_practices_exp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_best_practices_exp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f79d88717cfa9a7b4df6efabb7fbb68f2c511f5c024c13ac8bc2b5915084e27b
description: This information helps you implement recommendations and troubleshoot when using Mobile Publisher.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Best Practices and Rejection Handling

This information helps you implement recommendations and troubleshoot when using Mobile Publisher.

Setup for Mobile Publisher is available in Lightning Experience only. However, admins can switch to Lightning Experience from Salesforce Classic to manage the branded app lifecycle.

Recommendations

Mobile Publisher for Experience Cloud

- URLs that share a domain, but have different paths are treated as internal domain URLs and open inside the Experience Cloud site as a WebView.
- Experience Cloud users can be restricted from using the Experience Cloud app through external client app settings. See [Manage External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.manage_external_client_apps.htm&language=en_US) for more information.
- Avoid using custom components for viewing or downloading files such as images or PDFs. Use the file reader provided by the mobile operating system (Android or iOS) to view files by tapping directly on the image or PDF.
- Submit a beta app request after you know the final Experience Cloud site URL.
- Use the final branded App Name in a test project since the App Name gets tied to the Experience Cloud site URL.
- Use CDN for content storage and distribution that’s geographically closer to your users. CDN changes the URL for the Experience Cloud site.
- Avoid using pop-up windows or new tabs in the Experience Cloud site, because they aren’t optimized for mobile apps.
- To ensure no last-minute changes to Experience Cloud site URLs, work closely with your site admins.
- Experience Cloud site admins should avoid making any URL changes after the Mobile Publisher for Experience Cloud app is live.
- For orgs with multiple Experience Cloud sites, deep linking to other sites can cause issues.
- Google Chrome blocks the download of files and content from insecure sources (HTTP). Ensure that your files or content is fully migrated to HTTPS to protect your users and to avoid any issues.
- Use a sandbox or UAT environment for testing.
- Use standard components for logout.
- Only enable the **Manage mySalesforce App** permission for admins or specific required profiles.
- When you create a site for testing in a sandbox, ensure that the underlying technology is the same as the site in production. For example, if your production site uses an LWR template, your sandbox site must use the same LWR template. And if your production site uses an Aura template, the sandbox site must use the same Aura template.

- **[Testing](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_best_practices_test.htm&release=264.0.0&type=5)**  
    This information helps you troubleshoot when testing Mobile Publisher apps.
- **[Authentication](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_best_practices_auth.htm&release=264.0.0&type=5)**  
    This information helps you troubleshoot authentication issues when using Mobile Publisher.
- **[De-list or Remove Apps from App Stores](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_delist_apps.htm&release=264.0.0&type=5)**  
    Learn how to temporarily remove apps from app stores or decommission apps that are no longer being used.
- **[Troubleshooting iOS App Rejections for Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_ios_rejections.htm&release=264.0.0&type=5)**  
    Identify the cause of an iOS app rejection during Mobile Publisher onboarding or Apple App Review. Use the resolution for your rejection to determine what to update before requesting another review.
- **[Troubleshooting Android App Rejections for Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_android_rejections.htm&release=264.0.0&type=5)**  
    Identify the cause of an Android app rejection during Mobile Publisher onboarding or Google Play review. Use the resolution for your rejection to determine what to update before you request another review.
- **[Mobile Publisher for Experience Cloud Best Practices and Troubleshooting](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_troubleshooting.htm&release=264.0.0&type=5)**  
    Here’s some best practices and troubleshooting when using Mobile Publisher for Experience Cloud.
- **[Known Issues and Limitations for Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_best_practices_known_issues.htm&release=264.0.0&type=5)**  
    Learn about known issues for Mobile Publisher.