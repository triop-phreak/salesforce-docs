---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab663778f24a4c2912eaf6c348bd38bee50cc59829b8ceebc182bfad9174b689
title: Set User Role Permissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/setting_user_permissions_via_the_web_services_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/setting_user_permissions_via_the_web_services_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f911c1fac0763ac6c24aa56642e01f0346cfcda0928fee6d509f993215ec5c1b
products:
  - Marketing Cloud Engagement
---
# Set User Role Permissions

You can enable or disable access to features and information within your account via roles.

Use these code examples as a model for building your own API calls.

## Sample Code - SOAP Envelope

```
<soap:Body>
    <UpdateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
        <Objects xsi:type="AccountUser">
            <Client>
                <ID>12345</ID>
            </Client>
            <ID>12345</ID>
            <Role>
                <ID>25</ID>
            </Role>
        </Objects>
    </UpdateRequest>
</soap:Body>
```

### List of User Permissions

This table defines the permissions that you can set using SOAP API. Not all accounts include all available features. Contact your Account Executive for more information about the features that are active in your account.

| Role ID | Role Name        | Description                                                       |
| ------- | ---------------- | ----------------------------------------------------------------- |
| 3       | CLIENT_ADMIN     | Can add users to an account                                       |
| 4       | PRO_ADMIN        | Can create and view accounts                                      |
| 5       | VIEW_TRACKING    | Can only view tracking information                                |
| 6       | CRT_LIST_VIEW    | Can only view and modify published email messages                 |
| 7       | RM_TMPLT         | Can't access templates                                            |
| 8       | SEND_EMAIL_OFF   | Can't send email messages                                         |
| 12      | DELETE_LIST_OFF  | Can't delete lists                                                |
| 13      | PROFILE_READONLY | Can't modify profile attributes                                   |
| 14      | SF_REPORTS       | Can run Salesforce.com reports                                    |
| 15      | SF_REPORTS_FULL  | Can run Salesforce.com reports and retrieve all contacts          |
| 16      | DENY_LIST_ACCESS | Can't access lists                                                |
| 17      | DELETE_EMAIL_OFF | Can't delete email messages                                       |
| 18      | CREATE_EMAIL_OFF | Can't create email messages                                       |
| 19      | EXT_SEND_INTGRN  | Can link to an external website for email sends                   |
| 23      | WebServices      | Can use the SOAP API                                              |
| 24      | ATTRIBS_READONLY | Cannot modify profile attribute values                            |
| 25      | ADMIN_DATA_MAN   | Can access administrative data management                         |
| 26      | TEST_SEND_ONLY   | Can only conduct test sends                                       |
| 28      | REMOVE_CRM       | Can't access Marketing Cloud Engagement from any external systems |
| 29      | REMOVE_INTERACT  | Can't access any interactions                                     |
| 30      | REMOVE_360       | Can't access 3sixty                                               |
| 31      | SYS_DEF_ADMIN    | Enables user as system-defined admin                              |
| 32      | SYS_DEF_CONTENT  | Enables user as system-defined content creator                    |
| 33      | SYS_DEF_DATA     | Enables user as system-defined data manager                       |
| 34      | SYS_DEF_ANALYST  | Enables user as system-defined analyst                            |
| 35      | MANAGE_DATA_EXT  | Permits user to manage data extension data and retention policy   |
| 38      | APPROVER         | Allow user to approve email messages                              |
| 39      | SYS_DEF_DS_USER  | Distributed Sending User                                          |
