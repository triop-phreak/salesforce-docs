---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0f092d6128839a2d91c16447bda785eb5a8ec293928e7040dd1627c45b9f454
title: Develop a Telephony System Login Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-telephony-login-page.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-telephony-login-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a46c628dedc56b384a71108a110d1e8d0900580d8ae98cd4bdffde7b5c9454e6
products:
  - Service Cloud Voice
---

# Develop a Telephony System Login Page

If needed, create a telephony system login page that appears in the Omni-Channel utility in the Lightning service console.

Complete this step if your telephony provider doesn’t support SSO, meaning that reps must log into a telephony system to make and receive calls. The telephony system must maintain the duration and validity of the login session.

1.  In your ConversationVendorInfo file, include a login URL in the `customLoginUrl` field.

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?>
    <ConversationVendorInfo xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    ... 
        <customLoginUrl>https://YOUR_SERVER_LOGIN_URL</customLoginUrl>
    ...
    </ConversationVendorInfo>
    
    ```

2.  In the response to init(), set **showLogin** to true and include an optional number for **loginFrameHeight** in the InitResult object.

3.  Upon initialization, the Omni-Channel utility shows an iframe that is populated with the URL specified in the **scvVendorLoginUrl** field of customSettings in the callCenter file:

    ![Omni login window](https://developer.salesforce.com/media/voice-pt-dev-guide/omni_login.png)

4.  Publish a Connector API event with the login result to show either a login failure or the dialer.

    ```nolang
    publishEvent({
      eventType: Constants.SHARED_EVENT_TYPE.LOGIN_RESULT, 
      payload: new GenericResult({ success: true })
    });
    ```

5.  The rep can now log out from Omni-Channel.

    ![Omni-Channel logout window](https://developer.salesforce.com/media/voice-pt-dev-guide/omni_logout.png)

6.  In the event of a session timeout, the telephony vendor can trigger a logout from the Connector API and use the Connector API publishEvent method. The vendor can provide a loginFrameHeight for the login iframe. If no value is provided, a default value of 350 is used.

    ```nolang
    publishEvent({ 
      eventType: Constants.SHARED_EVENT_TYPE.LOGOUT_RESULT,
      payload: new LogoutResult({ success: true, loginFrameHeight: 350 }) 
    })
    ```

    **note:** Clicking **Log Out** in the Voice Call Simulator performs the same action. To learn more, see [Test Your Implementation with the Voice Call Simulator](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-test-implementation.md).


**See Also**  


-   [*Service Cloud Connector API Reference*: logout](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-logout.html)

