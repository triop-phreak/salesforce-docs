---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1638c81c8d94408c89e6f7d38c29e97e1b35dfc302f0ab2812b0842c82a1b88
title: Gather Consent and Disclosure Authorizations from Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_consent_gather_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_gather_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18e8f7b2113dd4c4454e3725363b3427685def95569b2696aef2253c0eea83fd
description: Make sure that your customers agree to information disclosure policies before capturing or sharing sensitive data. Monitor consent and disclosure authorization requests provided to users, and track their responses. The process also supports consent on behalf of another person or group.
products:
  - Financial Services
release: "264"
---
# Gather Consent and Disclosure Authorizations from Customers

Make sure that your customers agree to information disclosure policies before capturing or sharing sensitive data. Monitor consent and disclosure authorization requests provided to users, and track their responses. The process also supports consent on behalf of another person or group.

You can track whether a person has seen, signed, or rejected an info authorization request form, and how and when they gave their response. Optionally, capture additional information about the user response, including the user’s email address, IP address, or geographic location at the time of consent, for verification and audit purposes.

To record a response to an info authorization request form:

1. On an Info Authorization Request detail page, click the **Related** tab.
    
    ![The Info Authorization Request Forms related to an Info Authorization Request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/consent/fsc_consent_generate_requests.png)
2. Select one of the forms in the **Info Authorization Request Forms** related list.
3. From the dropdown menu in the upper right, select **Edit**.
    
    ![The Edit Info Authorization Form page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/consent/fsc_consent_request_form_response.png)
4. (Optional) To capture a simple response in this record:
    1. In the Latest Response Date Time section, set the **Date** and **Time** fields to the time when the response was given.
    2. From the **Response Status** dropdown, select the appropriate value, such as Seen, Signed, or Rejected.
5. (Optional) To capture a more detailed response, create an Authorization Form Consent record:
    1. From the **Latest Authorization Form Consent** dropdown, select \+ New Authorization Form Consent.
        
        ![The Edit Info Authorization Form page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/consent/fsc_consent_new_form_response.png)
    2. On the New Authorization Form Consent page, enter a descriptive **Name**.
    3. From the **Consent Giver** dropdown, select the account, contact, individual, or person who provided the response.
    4. From the **Authorization Form Text** dropdown, select the record representing the text that was shown to the person giving the response.
    5. (Optional) Add details about the source of the subject’s response in the **Consent Captured Source** and **Consent Captured Source Type** fields.
    6. In the Consent Captured Date Time section, set the **Date** and **Time** fields to the time when the response was received.
    7. (Optional) In the Consent Expiration Date Time section, set the **Date** and **Time** fields to the time when the response stops being valid.
    8. From the **Status** dropdown, select the appropriate value, such as Seen, Signed, or Rejected.
    9. Save your work.
6. On the Edit Information Authorization Form, save your work to record the response.