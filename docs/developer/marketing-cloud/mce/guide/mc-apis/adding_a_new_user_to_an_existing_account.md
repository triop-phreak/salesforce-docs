---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e281f9bc4c85e7f73eaaa47e5bea8964df26811c1f5d84ba7301c34a61443ba
title: Add a User to an Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/adding_a_new_user_to_an_existing_account.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/adding_a_new_user_to_an_existing_account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ff0c6b9f453985877b9304bf88e09703b562d406d7855e72476130787c71464
products:
  - Marketing Cloud Engagement
---
# Add a User to an Account

To give a new person access to your account and specify the actions that the user can perform, add a user to your account. You can perform this action via the SOAP API to add new users to accounts owned by embedded partners. You can also use this code to add users from information taken from third-party sources, such as HR systems.

## Sample SOAP Envelope

This example includes the required attributes for the user by using the `AccountUser` object.

```xml
<s:Envelope
  xmlns:s="http://www.w3.org/2003/05/soap-envelope"
  xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
  <s:Header>
    <a:Action s:mustUnderstand="1">Create</a:Action>
    <a:To s:mustUnderstand="1">https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx</a:To>
    <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
  </s:Header>
  <s:Body
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options></Options>
      <Objects xsi:type="AccountUser">
        <PartnerKey xsi:nil="true"></PartnerKey>
        <ObjectID xsi:nil="true"></ObjectID>
        <Client>
          <ID>12345</ID>
        </Client>
        <UserID>ACRUZ</UserID>
        <Password>XXX</Password>
        <Name>ACRUZ</Name>
        <Email>acruz@example.com</Email>
        <ActiveFlag>true</ActiveFlag>
        <IsAPIUserSpecified>true</IsAPIUserSpecified>
        <IsAPIUser>true</IsAPIUser>
        <IsLockedSpecified>true</IsLockedSpecified>
        <IsLocked>true</IsLocked>
        <MustChangePassword>true</MustChangePassword>
        <MustChangePasswordSpecified>true</MustChangePasswordSpecified>
        <DefaultBusinessUnit>12345</DefaultBusinessUnit>
        <UserPermissions>
          <UserAccess>
            <ID>3</ID>
            <IDSpecified>true</IDSpecified>
          </UserAccess>
        </UserPermissions>
        <SsoIdentities>
          <SsoIdentity>
            <IsActive>true</IsActive>
            <FederatedID>ACRUZ</FederatedID>
          </SsoIdentity>
        </SsoIdentities>
      </Objects>
    </CreateRequest>
  </s:Body>
</s:Envelope>
```

## Related Items

- [Add a User](https://help.salesforce.com/articleView?id=mktg.mc_overview_add_a_user.htm)
- [Roles and Permissions in Marketing Cloud Engagement](https://help.salesforce.com/articleView?id=mktg.mc_overview_roles.htm)
- [AccountUser Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/accountuser.md)
