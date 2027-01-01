---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b5711cec796eeb01f400b6ebed1f5b016be6dd19e177a58eff0ad3d0954bda8
title: Configure Identity Capture for Embedded Marketing Cloud Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_configure_embedded_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_configure_embedded_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d949e44b67272760c3a6cef26d1864afbd3bbcb8c2504aa17cecf71c4f2b602
description: Add the Data Cloud Web SDK and a consent event to the host page of an external website or Experience Cloud LWR site that embeds a Marketing Cloud form. Data 360 then associates form activity with the visitor's device and consent context.
products:
  - Marketing
release: "264"
---
# Configure Identity Capture for Embedded Marketing Cloud Forms

Add the Data Cloud Web SDK and a consent event to the host page of an external website or Experience Cloud LWR site that embeds a Marketing Cloud form. Data 360 then associates form activity with the visitor's device and consent context.

Complete these prerequisites before you configure the host page:

- For an LWR site, connect the site to Data 360 and confirm that the Experience Cloud connector data streams are active.
- Configure consent tracking for the site. Either turn on consent by default or show a consent banner that visitors click to opt in.
- Get access to edit the `<head>` section of the host page. For an external site, a web developer usually manages this access.

A web tracking beacon captures a device ID when a visitor opens the host page. The device ID identifies a browser or device, but not the visitor.

When the visitor submits an embedded form, the form is immediately removed from the page. To associate the submitted email address with the device ID, initialize the Data Cloud Web SDK and set consent before the visitor submits the form. Experience Cloud Tag Manager, which is enabled automatically, processes and forwards the event data to Data 360. Forms hosted on a landing page create identity attributes and contact point email events automatically.

Form submissions and experience interactions are tracked separately. The values that visitors submit in the form are stored in an object and sent to Data 360. Identity capture applies only to experience interactions, such as clicks and edits on the form.

1. Add the Data Cloud Web SDK beacon script and initialization script to the `<head>` section of the host page.
    
    Copy the beacon script URL from the Data Cloud setup page in Setup and use it in place of `BEACON_SCRIPT_URL_FROM_DATA_CLOUD_SETUP` in the sample. Where you add the scripts depends on your site type:
    
    - External site: Add the scripts to the site's `<head>` tag.
    - LWR site: From Setup, go to **All Sites** | **Builder** | **Settings**, and then use **Edit Head Markup**.
    
    Scripts in the `<head>` section initialize automatically. Load the form without waiting for initialization.
    
    ```
    <!-- Beacon script -->
    <script src="BEACON_SCRIPT_URL_FROM_DATA_CLOUD_SETUP"></script>
    
    <!-- Web SDK initialization script -->
    <script>
      SalesforceInteractions.init({
        consents: [{
          provider: 'Web SDK',
          purpose: 'Tracking',
          status: 'OptIn'
        }]
      });
    </script>
    ```
2. Add the consent event to the same `<head>` section.
    
    Experience Cloud Tag Manager doesn't send data until the visitor opts in. This sample grants consent for every visitor. To pass each visitor's actual choice, replace `true` with the value that your consent management provider returns.
    
    The consent value applies to the active browser session. Send the consent event again after each page refresh.
    
    ```
    <script>
      document.dispatchEvent(
        new CustomEvent('experience_interaction', {
          bubbles: true,
          composed: true,
          detail: {
            name: 'set-consent',
            value: true,
          },
        })
      );
    </script>
    ```
3. Add the form embed code to the `<body>` section of the host page.
    
    The Web SDK and consent scripts are in the `<head>` section, so they load before the form.
4. Open the host page in a test environment.
    
    If the site prompts you for consent, grant it.
5. Submit the form with a test email address.
6. Verify that Data 360 received the event data that associates the test email address with a device ID.
    
    The event data appears in the data model object (DMO) mapped to the data stream that you created. It can take 1–2 minutes for the data to appear.

If you can't modify the `<head>` section of the host page or need a different deployment method, use one of these options.

  
| Workaround | Implementation Details | Best For |
| --- | --- | --- |
| Manual Event Call | Trigger the `SalesforceInteractions.sendEvent()` method to pass the captured email address explicitly. Verify consent before the visitor submits the form, and then call the method after the form submission. | Sites where access to the `<head>` section is restricted or managed by third-party teams |
| Data 360-Managed Landing Pages | Host the form by using a Data 360-managed Landing Page and Forms context rather than embedding it on an external site. | Deployments that require built-in identity tracking without custom configuration of scripts on the parent page |