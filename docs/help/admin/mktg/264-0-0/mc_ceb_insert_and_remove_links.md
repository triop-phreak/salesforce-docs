---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88f0dc88c2a1de12e0aaac0e6f21597d2507f0a9c91a83dd5c0fe3af92e4223d
title: Insert and Remove Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_insert_and_remove_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_insert_and_remove_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79697dfdfeb6d6b671f7a2f44e62d76ac55d60f8acb17b930b670ec011ce5414
description: Build and remove links in a Content Builder text block.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Insert and Remove Links

Build and remove links in a Content Builder text block.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)

Note Do not include personally identifiable information, such as email address, in email links.

1. Highlight the text you want to format as a hyperlink.
2. Click **Link** ![the insert link button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/mc_content_creation/images/insert_link.png).
3. From Link To, choose the type of link and complete these fields.
    1. Website - Enter the URL of the web site.
        
        Http:// is inserted in the URL automatically.
    2. Secure Website -If the web site address begins with https://, select this type and enter the URL.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
        
        Note Https:// is inserted in the URL automatically.
    3. Email Address - Enter the full email address and subject line of the email.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
        
        Note The HTML code mailto: inserts automatically.
    4. Forward to a Friend - The system populates the Forward to a Friend code when you choose this value. You can still edit the tool tip and link alias.
    5. Microsite - Select the site and page of an email classic microsite.
    6. CloudPages Microsite - Select the site and page of a CloudPages microsite.
    7. CloudPages Landing Page - Select the CloudPages landing page.
    8. Browse to content stored in your account or upload new content.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_tip.png)
        
        Tip As a best practice, use document links rather than attaching a document directly to an email. Document links let you track how many subscribers open the document.
    9. Anchor to text - Select the name of the anchor you created in this email.
    10. Other - Enter a value that does not match the other types, such as a personalization string.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
        
        Note For example, if you have an attribute that contains a URL, you can insert the personalization string to use the personalized URL for each subscriber.
4. To turn on conversion tracking feature, select **Conversion Tracking Link**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note If your web site has been set up for conversion tracking, you can track the conversion rate for links to your web pages.
5. Enter descriptive text in Tool Tip.
    
    This text appears when a subscriber hovers over the text or image for which the tool tip is defined.
6. Enter a descriptive name in Tracking Alias.
    
    If no tracking alias is specified, then what you entered in link URL appears in the tracking results.
7. To remove a link, click the link text and click **unlink**.
8. To update an existing link, right-click the link and click **edit**.

The selected text is now highlighted as a link.