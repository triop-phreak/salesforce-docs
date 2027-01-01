---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fe1d362097addbc1b6453d4c621c045b00b93cf0e4dca2c6a1ef87e7c3a4369
title: Variable Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_variable_tags_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_variable_tags_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9eec652e100f2efcbf82f8255abd20dfca2fbc81c38e598f2906457247350ef
description: Account Engagement variable tags represent information about your prospects, Account Engagement users, and your business unit. Variable tags are part of a legacy merge language and aren’t available in business units created after June 12, 2020.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Variable Tags

Account Engagement variable tags represent information about your prospects, Account Engagement users, and your business unit. Variable tags are part of a legacy merge language and aren’t available in business units created after June 12, 2020.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

If you use variable tags, we recommend [upgrading to Handlebars Merge Language (HML)](https://help.salesforce.com/s/articleView?id=000380878&type=1&language=en_US).

 
| Variable Tag | Data the Tag Displays |
| --- | --- |
| %%account\_address%% | The address on file for your business unit. Admins can update this address in Business Unit Settings. |
| %%address\_one%% | Prospect’s Address One field |
| %%address\_two%% | Prospect’s Address Two field |
| %%addthis\_url\_email%% | Link to share via email |
| %%addthis\_url\_facebook%% | Link to share via Facebook post |
| %%addthis\_url\_linkedin%% | Link to share via LinkedIn |
| %%addthis\_url\_more%% | Link to share on other social media sites |
| %%addthis\_url\_twitter%% | Link to share via Twitter |
| %%annual\_revenue%% | Prospect’s Annual Revenue field |
| %%assigned\_user.name%% | Assigned user’s name; displayed as _first\_name_ _last\_name_ |
| %%assigned\_user.first\_name%% | Assigned user’s first name |
| %%assigned\_user.last\_name%% | Assigned user’s last name |
| %%assigned\_user.phone%% | Assigned user’s phone number |
| %%assigned\_user.email%% | Assigned user’s email address |
| %%city%% | Prospect’s City field |
| %%comments%% | Prospect’s Comments field |
| %%company%% | Prospect’s Company field |
| %%country%% | Prospect’s Country field |
| %%crm\_id%% | Prospect’s Lead or Contact CRM ID |
| %%department%% | Prospect’s Department field |
| %%email%% | Prospect’s Email field |
| %%email\_preference\_center%% | Link to the default Email Preference Center page |
| %%fax%% | Prospect’s Fax field |
| %%first\_name%% | Prospect’s First Name field |
| %%industry%% | Prospect’s Industry field |
| %%job\_title%% | Prospect’s Job Title field |
| %%last\_name%% | Prospect’s Last Name field |
| %%phone%% | Prospect’s Phone field |
| %%prospect\_account.annual\_revenue%% | Prospect account’s Annual Revenue field |
| %%prospect\_account.billing\_address\_one%% | Prospect account’s Billing Address One field |
| %%prospect\_account.billing\_address\_two%% | Prospect account’s Billing Address Two field |
| %%prospect\_account.billing\_city%% | Prospect account’s Billing City field |
| %%prospect\_account.billing\_country%% | Prospect account’s Billing Country field |
| %%prospect\_account.billing\_state%% | Prospect account’s Billing State field |
| %%prospect\_account.billing\_zip%% | Prospect account’s Billing Zip field |
| %%prospect\_account.description%% | Prospect account’s Description field |
| %%prospect\_account.employees%% | Prospect account’s Number of Employees field |
| %%prospect\_account.fax%% | Prospect account’s Fax field |
| %%prospect\_account.industry%% | Prospect account’s Industry field |
| %%prospect\_account.name%% | Prospect account’s Name field |
| %%prospect\_account.number%% | Prospect account’s Number field |
| %%prospect\_account.ownership%% | Prospect account’s Ownership field |
| %%prospect\_account.phone%% | Prospect account’s Phone field |
| %%prospect\_account.rating%% | Prospect account’s Rating field |
| %%prospect\_account.shipping\_address\_one%% | Prospect account’s Shipping Address One field |
| %%prospect\_account.shipping\_address\_two%% | Prospect account’s Shipping Address Two field |
| %%prospect\_account.shipping\_city%% | Prospect account’s Shipping City field |
| %%prospect\_account.shipping\_country%% | Prospect account’s Shipping Country field |
| %%prospect\_account.shipping\_state%% | Prospect account’s Shipping State field |
| %%prospect\_account.shipping\_zip%% | Prospect account’s Shipping Zip field |
| %%prospect\_account.sic%% | Prospect account’s SIC Code field |
| %%prospect\_account.site%% | Prospect account’s Site field |
| %%prospect\_account.ticker\_symbol%% | Prospect account’s Ticker Symbol field |
| %%prospect\_account.type%% | Prospect account’s Type field |
| %%prospect\_account.website%% | Prospect account’s Website field |
| %%salutation%% | Prospect’s Salutation field |
| %%state%% | Prospect’s State field |
| %%subject%% | The email’s subject |
| %%territory%% | Prospect’s Territory field |
| %%unsubscribe%% | Link to the default unsubscribe page |
| %%user\_crm\_id%% | Assigned user’s CRM ID |
| %%user\_email%% | The sending user’s email |
| %%user\_first\_name%% | The sending user’s first name |
| %%user\_html\_signature%% | The sending user’s HTML signature |
| %%user\_job\_title%% | The sending user’s job title |
| %%user\_last\_name%% | The sending user’s last name |
| %%user\_name%% | The sending user’s full name |
| %%user\_phone%% | The sending user’s phone number |
| %%user\_text\_signature%% | The sending user’s text signature, available to edit in the user’s profile |
| %%user\_url%% | Link to your company’s website from assigned user’s URL field |
| %%view\_online%% | Link to view an email message in a web browser (Inbox integrations, such as Engage for Gmail, don’t support this variable tag.) |
| %%website%% | Prospect’s Website field |
| %%years\_in\_business%% | Prospect’s Years In Business field |
| %%zip%% | Prospect’s Zip field |

#### See Also

- [Handlebars Merge Fields in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_handlebars_merge_fields.htm&release=264.0.0&type=5 "Handlebars Merge Language (HML) offers fields that represent business unit information, user information, and data from prospect records. To further personalize your content, create merge fields for any custom prospect or prospect account field not set to record multiple responses.")