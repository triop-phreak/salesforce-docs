---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 931543ce53c8432d955bd8e848ca072e565d9f961077c6a79caa5542e4e00ffb
title: Generate Consent Authorization Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_consent_generate_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_generate_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a299280e0dc329d74840c6e222d8947ce60daa0ec31f86926ec6be2b7b45c5d
description: Manage consent and disclosure authorizations from customers alongside the accounts, financial accounts, and other records they pertain to. Generate multiple authorization form requests for a data use purpose.
products:
  - Financial Services
release: "264"
---
# Generate Consent Authorization Requests

Manage consent and disclosure authorizations from customers alongside the accounts, financial accounts, and other records they pertain to. Generate multiple authorization form requests for a data use purpose.

Generate consent and disclosure forms for users to sign by creating an authorization request for a specific data use purpose. A single authorization request produces one or more authorization form requests for a customer, based on the data uses.

For example, during a mortgage loan initiation process a loan officer can create a Mortgage Disclosures authorization request. The Mortgage Initiation data use purpose listed two distinct uses, relating to two authorization forms. The request then generates multiple authorization request forms for the borrower to sign, including a Mortgage Servicing Disclosure form and a Good Faith Estimate Disclosure form.

To create an Info Authorization Request record:

1. From the Apps menu, enter info in the search field, then select **Info Authorization Request**.
2. Click **New**.
    
    ![The Info Authorization Request Forms related to an Info Authorization Request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/consent/fsc_consent_info_auth_request.png)
3. On the New Info Authorization Request page, enter a descriptive **Name**.
4. From the **Data Use Purpose** dropdown, select a data use purpose.
5. From the **Pertains To** dropdown, select the account that is the subject of the authorization.
6. From the **Consenter** dropdown, select the account provides the consent response.
7. (Optional) From the **Requester** dropdown, select the account, contact, or person who requested that authorization.
8. (Optional) From the **Locale** dropdown, select the most appropriate locale for the consenter.
9. (Optional) From the **Communication Type** dropdown, select the way to notify the consenter about the request.
10. (Optional) If the request is to be seen and authorized by more than one consenter, add a Multiparty Information Authorization Request.
    1. Click the search box that says **Search Multiparty Information Authorization Requests...**.
    2. Select an existing request or click **\+ New Multiparty Information Authorization Request** to create one.
    3. Enter a descriptive name for the multiparty request.
    4. Click the **Data Use Purpose** field and select the same data use purpose that’s specified in the related Info Authorization Request.
    5. Select an authorization type from the **Authorization Type** dropdown. The authorization type determines how many consenters must sign for the Info Authorization Request to be approved.
        
        The possible authorization type values are:
        
        - **All**: Every person approves the request.
        - **Any**: At least one person approves.
        - **Half or Majority**: Half or more of the people approve.
        - **Majority**: More than half the people must approve.
    6. Save your work.
        
        ![New Multiparty Information Authorization Request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/consent/fsc_consent_multiparty.png)
11. For a new Information Authorization Request, leave the **Response Status** dropdown set to New.
12. In the Requested Date Time section, set the **Date** and **Time** fields to the time when the request was made.
13. In the Expiration Date Time section, set the **Date** and **Time** fields to the time when the request becomes invalid.
14. Save your work.
15. On the Info Authorization Request detail page, click the **Related** tab. The **Info Authorization Request Forms** related list displays one or more records generated for this request. A record is generated for each active authorization form that’s related to the data use purpose specified in the Info Authorization Request.
    
    ![The Info Authorization Request Forms related to an Info Authorization Request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/consent/fsc_consent_generate_requests.png)