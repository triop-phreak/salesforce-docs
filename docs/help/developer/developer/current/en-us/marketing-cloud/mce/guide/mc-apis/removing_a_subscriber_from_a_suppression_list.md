---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a55be58dee72c09b2a836bd4e496171dfc4f628b963ee38538dbe72c819a879
title: Remove a Subscriber from a Suppression List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/removing_a_subscriber_from_a_suppression_list.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/removing_a_subscriber_from_a_suppression_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6766253f273e5597cd3f17ba9125890a9447b28df0a6b809aeb292b735cb1432
products:
  - Marketing Cloud Engagement
---
# Remove a Subscriber from a Suppression List

By removing a subscriber from a suppression list, you enable that subscriber to again receive sends that Marketing Cloud didn't send previously.

This information doesn't remove a subscriber's record from your account. Don't delete the actual subscriber information.

Use this SOAP envelope example as a model for creating an API call.

```xml
<soap:Body>
   <UpdateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Objects xsi:type="Subscriber">
         <EmailAddress>example@example.com</EmailAddress>
         <SubscriberKey>example@example.com</SubscriberKey>
         <Lists>
            <PartnerKey xsi:nil="true"/>
            <ID>123456</ID>
            <Action>delete</Action>
         </Lists>
      </Objects>
   </UpdateRequest>
</soap:Body>
```
