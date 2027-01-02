---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f10b261024cd23d1422ff2e48de0a69518ded3755de55eaac5186ef6f89ba96
title: Create an External Client App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-create-connectedapp.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-create-connectedapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10d71c4133e26408a86d034f752398a1c49516ae92262aae786bef6574317657
products:
  - Loyalty Management
---

# Create an External Client App

Create an external client app for Amazon Web Services (AWS) to connect with the Loyalty Management Receipt Scanner Kit unlocked package. This external client app enables secure OAuth authentication so that the Expense Analysis API runs after the receipts are uploaded and creates transaction journals for the submitted receipts.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

|User Permissions Needed| |
|-----------------------|--|
|To create external client apps:|Customize Application. AND. Modify All Data OR Manage External Client Apps.|

1.  From Setup, in the Quick Find box, enter `certificate` **Certificate and Key Management**

2.  Under Certificates, click **Create Self-Signed Certificate**

3.  Enter a label and unique name for the certificate.

4.  Save the new certificate.

5.  Click **Download Certificate**

6.  Create an [External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)

7.  Under OAuth Settings, enable **Enable OAuth**

8.  In the Callback URL, enter `https://login.salesforce.com/services/oauth2/token/callback`

9.  Select **Use digital signatures**

10. Click **Choose file**

11. In the Selected OAuth Scopes section, move the **Manage user data via APIs (api)** **Perform requests at any time (refresh_token, offline_access)**

12. Save the external client app.

13. From Setup, in the Quick Find box, enter `External Client Apps Manager` **External Client Apps Manager**

14. From the actions list for the external client app, select **Edit Policies**

15. Under OAuth Policies, from the Permitted Users dropdown, select **Admin approved users are Pre-authorized**

16. From Timeout Value, select **24 hours**

17. Save your changes. After you turn on this option, manage access using [profiles and permission sets](https://help.salesforce.com/s/articleView?id=platform.security_data_access_mgmt.htm&type=5)

18. In the Quick Find box, enter `custom` **Custom Settings**

19. For the Manage Authenticate Setting whose namespace prefix is ReceiptScanner, select **Manage** **New**

20. Under Manage Authenticate Setting Information, enter these values.

    -   Name: Enter `Manage Authentication`
    -   Audience: Based on your environment, enter one of the values: `https://test.salesforce.com/` or `https://login.salesforce.com/`
    -   Certificate: Enter the certificate name, without the extension
    -   Consumer Key: Enter the consumer key. To get the consumer key, from the App Manager setup, for the Manage Authentication app, select **View**. Under API (Enable OAuth Settings), click **Manage Consumer Details**, enter your credentials, and then copy the consumer key.
    -   Subscriber: Enter the username of the Salesforce admin.
    -   Token Endpoint: Based on your environment, enter one of the values: `https://test.salesforce.com/services/oauth2/token` or `https://login.salesforce.com/services/oauth2/token`
21. Save your changes.


