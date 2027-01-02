---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37247f5ed099261640bc19fe27f7870f42aad036ec3bc1e92ed342b57677a293
title: Reset Your Private Key
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Additional-Resources/reset-your-private-key.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/reset-your-private-key.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cea710a2a1bf082202e6afbe8d6f0dd7a357729b0ce7c87d9eaf41a8b665cb3d
products:
  - Salesforce Platform
---

# Reset Your Private Key

After you sign up for an account, you download or save your private key in the form of a .pem file. But sometimes things happen. If you lose your private key, you can reset it.

Resetting your key generates a new key, but you still have access to your datasets and models. However, your previous key will no longer work.

1.  Navigate to the reset page at [https://api.einstein.ai/web/reset](https://api.einstein.ai/web/reset).

2.  Type the email address associated with your Einstein Vision and Language account. Note that this is the account email address and not your Salesforce username.

3.  Click **Reset My Private Key**.

![ResetPrivateKey](https://developer.salesforce.com/media/reset_private_key.png)

4.  You'll receive an email with a link that takes you to a page where you can download your key.

**important:** The **Download Key** button is only supported in the most recent version of Google Chrome <sup>TM</sup>. If you're using a different browser, you can cut and paste your key into a text file and save it as `einstein_platform.pem`.
