---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c728d7ca37eee27f52fc965dc48b69c2b6225e898d37e2251a8537c95f011c1
title: Lead
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-lead.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f5cb5a6165b40bc34c1a92995da1e31838e613666a88223a77a93cfe531fe8e
products:
  - Salesforce Platform
---
# Lead

Represents a prospect or lead.

**note:** When importing lead data, users need the Set Audit Fields upon Record Creation permission to assign values to audit fields such as `CreatedDate`. Audit fields are automatically updated during API operations unless you set these fields yourself.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `merge()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionCadenceAssigneeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The ID of the sales rep designated to work the lead through their assigned cadence. when the Sales Engagement license is enabled. To see this field, the user also needs the Sales Engagement User or Sales Engagement Quick Cadence Creator user permission set.
- **Relationship name:** ActionCadenceAssignee
- **Relationship type:** polymorphic
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ActionCadenceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 45.0
- **Description:** The ID of the lead’s assigned cadence. when the Sales Engagement license is enabled. To see this field, the user also needs the Sales Engagement User or Sales Engagement Quick Cadence Creator user permission set.
- **Relationship name:** ActionCadence
- **Relationship type:** relationship
- **Refers to:** [ActionCadence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadence.html)

### ActionCadenceState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 50.0
- **Description:** The state of the current action cadence tracker. when the Sales Engagement license is enabled. To see this field, the user also needs the Sales Engagement User or Sales Engagement Quick Cadence Creator user permission set.
- **Possible values:**
  - **Complete** — Complete
  - **Error** — Error
  - **Initializing** — Initializing
  - **Paused** — Paused
  - **Processing** — Processing
  - **Running** — Running

### ActiveTrackerCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The number of cadences that are actively running on this lead. when the Sales Engagement license is enabled. To see this field, the user also needs the Sales Engagement User or Sales Engagement Quick Cadence Creator user permission set.

### ActivityMetricId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** When Einstein Activity Capture with Activity Metrics is enabled, the ID of the related activity metric.

This field is a relationship field.
- **Relationship name:** ActivityMetric
- **Relationship type:** relationship
- **Refers to:** [ActivityMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activitymetric.html)

### ActivityMetricRollupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** When Einstein Activity Capture with Activity Metrics is enabled, the ID of the related activity metric rollup.

This field is a relationship field.
- **Relationship name:** ActivityMetricRollup
- **Relationship type:** relationship
- **Refers to:** ActivityMetricRollup

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound form of the address. Read-only. For details on compound address fields, see Address Compound Fields.

### AnnualRevenue

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Annual revenue for the lead’s company.

### CampaignId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** City for the lead’s address.

### CleanStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 25.0
- **Description:** Indicates the record's clean status compared with Data.com. .

Several values for `CleanStatus` appear with different labels on the lead record.

Values include:

- `Acknowledged - Reviewed`
- `Different`
- `Inactive`
- `Matched - In Sync`
- `NotFound - Not Found`
- `Pending - Not Compared`
- `SelectMatch - Select Match Skipped`

### Company

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The lead’s company.

If person account record types have been enabled, and if the value of `Company` is null, the lead converts to a person account.

### CompanyDunsNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 24.0
- **Description:** The Data Universal Numbering System (D-U-N-S) number, which is a unique, nine-digit number assigned to every business location in the Dun & Bradstreet database that has a unique, separate, and distinct operation. Industries and companies use D-U-N-S numbers as a global standard for business identification and tracking. Maximum size is 9 characters.

This field is only available to organizations that use Data.com Prospector or Data.com Clean.

### CompanyLocal

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ConnectionReceivedId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 10.0
- **Description:** ID of the PartnerNetworkConnection that shared this record with your org. This field is available when Salesforce to Salesforce is enabled.
- **Relationship name:** ConnectionReceived
- **Relationship type:** relationship
- **Refers to:** [PartnerNetworkConnection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkconnection.html)

### ConnectionSentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 10.0
- **Description:** ID of the PartnerNetworkConnection that this record is shared with. This field is available Salesforce to Salesforce is enabled. In API version 16.0 and later, this value is `null`. Use PartnerNetworkRecordConnection object to forward records to connections.
- **Relationship name:** ConnectionSent
- **Relationship type:** relationship
- **Refers to:** [PartnerNetworkConnection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkconnection.html)

### ConvertedAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Object reference ID that points to the account into which the lead converted.

This is a relationship field.
- **Relationship name:** ConvertedAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ConvertedContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Object reference ID that points to the contact into which the lead converted.

This is a relationship field.
- **Relationship name:** ConvertedContact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### ConvertedDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Date on which this lead was converted.

### ConvertedOpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Object reference ID that points to the opportunity into which the lead has been converted.

This is a relationship field.
- **Relationship name:** ConvertedOpportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The lead’s country.

### CountryCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO country code for the lead’s address.

### DandbCompanyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 26.0
- **Description:** Reference ID to a Dun & Bradstreet® company record, associated with an account added from Data.com.
- **Relationship name:** DandbCompany
- **Relationship type:** relationship
- **Refers to:** [DandBCompany](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dandbcompany.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The lead’s description.

### DoNotCall

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The lead’s email address.

### EmailBouncedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** If bounce management is activated and an email sent to the lead bounced, the date and time of the bounce. Email bounce functionality isn't triggered by record updates, including updates to this field.

### EmailBouncedReason

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** If bounce management is activated and an email sent to the lead bounced, the reason for the bounce. Email bounce functionality isn't triggered by record updates, including updates to this field.

### EngagementScoreId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** EngagementScore
- **Relationship type:** relationship
- **Refers to:** EngagementScore

### ExportStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** Derived field for the record map for Partner Connect. The export status of this opportunity to the partner’s connected org. To see this field, enable Partner Connect and add the Export Vendor Records to an Authorized Partner Org user permission to the cosell export user. See [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

### Fax

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The lead’s fax number.

### FirstCallDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** The date and time of the first call placed to the lead. This field is available in API version 48.0 when the Sales Engagement license is enabled. To see this field, the user also needs the Sales Engagement User or Sales Engagement Quick Cadence Creator user permission set.

### FirstEmailDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** The date and time of the first email sent to the lead. This field is available in API version 48.0 when the Sales Engagement license is enabled. To see this field, the user also needs the Sales Engagement User or Sales Engagement Quick Cadence Creator user permission set.

### FirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The lead’s first name up to 40 characters.

### FirstNameLocal

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### GenderIdentity

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The lead’s internal experience of their gender, which may or may not correspond to their designated sex at birth.

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### GlobalPartyId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0

### HasOptedOutOfEmail

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the lead doesn’t want to receive email from Salesforce (`true`) or does (`false`). Label is **Email Opt Out**.
- **Default value:** false

### HasOptedOutOfFax

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the lead doesn’t want to receive faxes from Salesforce (`true`) or does (`false`). Label is **FaxOpt Out**.
- **Default value:** false

### HasPrivacyHold

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 57.0
- **Default value:** false

### IndividualId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 42.0
- **Description:** ID of the data privacy record associated with this lead. This field is available if you enabled Data Protection and Privacy in Setup.
- **Relationship name:** Individual
- **Relationship type:** relationship
- **Refers to:** [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### Industry

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Industry in which the lead works.

### InformalName

- **Type:** string
- **Properties:** Create, Nillable, Update

### InformalNameLocal

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsConverted

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the lead has been converted (`true`) or not (`false`). Label is **Converted**.
- **Default value:** false

### IsPriorityRecord

- **Type:** boolean
- **Properties:** Defaulted on create, Group
- **Introduced:** API version 59.0
- **Description:** Shows whether the user has marked the lead as important (`True`) or not (`False`). The default value is `false`.
- **Default value:** false

### IsUnreadByOwner

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** If true, lead has been assigned, but not yet viewed. See Unread Leads for more information. Label is **Unread By Owner**.
- **Default value:** false

### Jigsaw

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 22.0
- **Description:** References the ID of a contact in Data.com. If a lead has a value in this field, it means that a contact was imported as a lead from Data.com. If the contact (converted to a lead) wasn’t imported from Data.com, the field value is null. Maximum size is 20 characters. Label is **Data.com Key**.

  **important:** The `Jigsaw` field is exposed in the API to support troubleshooting for import errors and reimporting of corrected data. Don’t modify the value in the `Jigsaw` field.

### JigsawContactId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 23.0
- **Description:** The ID of the contact in reference to `Jigsaw`.

  **important:** The `Jigsaw` field is exposed in the API to support troubleshooting for import errors and reimporting of corrected data. Don’t modify the value in the `Jigsaw` field.

### LastActivityDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Value is the most recent of either:

- Due date of the most recent event logged against the record.
- Due date of the most recently closed task associated with the record.

### LastName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Last name of the lead up to 80 characters.

### LastNameLocal

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LastTransferDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 8.0

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the precise geolocation of an address. Acceptable values are numbers between –90 and 90 up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations

### LeadSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The origin or source of the lead.

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### MasterRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 8.0
- **Description:** If this record was deleted as the result of a merge, this field contains the ID of the record that was kept. If this record was deleted for any other reason, or hasn’t been deleted, the value is `null`.

When using Apex triggers to determine which record was deleted in a merge event, this field’s value is the ID of the record that remains in `Trigger.old`. In `Trigger.new`, the value is `null`.

This is a relationship field.
- **Relationship name:** MasterRecord
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### MiddleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The lead’s middle name. Maximum size is 40 characters.

### MiddleNameLocal

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### MobilePhone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The lead’s mobile phone number.

### Name

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Concatenation of `FirstName`, `MiddleName`, `LastName`, and `Suffix` up to 203 characters, including whitespaces.

### NumberOfEmployees

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Number of employees at the lead’s company. Label is **Employees**.

### PartnerAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** ID of the partner account for the partner user that owns this lead. Available if Partner Relationship Management is enabled or if digital experiences is enabled and you have partner portal licenses.

In API version 16.0 and later, the `Partner Account` field is set to the appropriate account for the partner user that owns the lead. If the owner of the lead isn’t a partner user, this field has no value.
- **Relationship name:** PartnerAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The lead’s phone number.

### PhotoUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** Path to be combined with the URL of a Salesforce instance (*Example:* https://`yourInstance`.salesforce.com/) to generate a URL to request the social network profile image associated with the lead. Generated URL returns an HTTP redirect (code 302) to the social network profile image for the lead.

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Postal code for the address of the lead. Label is **Zip/Postal Code**.

### Pronouns

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The lead’s personal pronouns, reflecting their gender identity. Others can use these pronouns to refer to the lead in the third person. The entry is selected from a picklist of available values, which the administrator sets. Maximum 40 characters.
- **Possible values:**
  - **He/Him** — He/Him
  - **He/They** — He/They
  - **Not Listed** — Not Listed
  - **She/Her** — She/Her
  - **She/They** — She/They
  - **They/Them** — They/Them

### ProspectEngagementScore

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0

### Rating

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Rating of the lead.

### Salutation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Salutation for the lead.

### ScheduledResumeDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The date and time when the action cadence tracker is going to resume after it’s paused or on a wait step. when the Sales Engagement license is enabled. To see this field, the user also needs the Sales Engagement User or Sales Engagement Quick Cadence Creator user permission set.

### Score

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0

### ScoreIntelligenceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the intelligent field record that contains lead score.
- **Relationship name:** ScoreIntelligence
- **Relationship type:** relationship
- **Refers to:** [ScoreIntelligence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scoreintelligence.html)

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** State for the address of the lead.

### StateCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO state code for the lead’s address.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Status code for this converted lead. Status codes are defined in `Status` and represented in the API by the LeadStatus object.

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Street number and name for the address of the lead.

### Suffix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The lead’s name suffix. Maximum size is 40 characters.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Title for the lead, such as CFO or CEO. The maximum size is 128 characters. When converting a lead to a person account, the conversion fails if the lead Title field contains more than 80 characters.

### Website

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Website for the lead.

## Converted Leads

Leads have a special state to indicate that they’ve been converted into an account, a contact, and an opportunity. Your client application can convert leads via the `convertLead()` call. Users can also convert leads in Salesforce. After a lead has been converted, it’s read only. However, you can query converted lead records. Only users with the View and Edit Converted Leads permission can update converted lead records.

Leads have several fields that indicate their converted status. These special fields are set when converting the lead in the user interface.

- `ConvertedAccountId`
- `ConvertedContactId`
- `ConvertedDate`
- `ConvertedOpportunityId`
- `IsConverted`
- `Status`

## Unread Leads

Leads have a special state to indicate that they haven’t been viewed or edited by the lead owner. In Salesforce, it’s helpful for users to know which leads have been assigned to them but that they haven’t touched yet. `IsUnreadByOwner` is `true` if the lead owner hasn’t yet viewed or edited the lead, and `false` if the lead owner has viewed or edited the lead at least one time.

## Lead Status Picklist

Each `Status` value corresponds to either a converted or unconverted status in the lead status picklist, as defined in the user interface. To obtain the lead status values in the picklist, a client application can query LeadStatus.

You can't convert a lead via the API by changing `Status` to one of the converted lead status values. When you convert qualified leads into an account, contact, and opportunity, you can select one of the converted status types for the lead. Leads with a converted status type are no longer available in the Leads tab, although you can include them in reports.

## Usage

If lead data is imported and you need to set the value for an audit field, such as `CreatedDate`, contact Salesforce Support. Audit fields are automatically updated during API operations unless you request to set these fields yourself.

To update a lead or to convert one with `convertLead()`, log in to your client application with the Edit permission on leads.

When you create, update, or upsert a lead, your client application can have the lead assigned to multiple user records based on assignment rules that have been configured in Salesforce.

To use this feature, your client application needs to set either of these options (but not both) in the AssignmentRuleHeader used in create or update:

| Field | Field Type | Details |
| --- | --- | --- |
| `assignmentRuleId` | reference | ID of the assignment rule to use. Can be an inactive assignment rule. If unspecified and `useDefaultRule` is `true`, then the default assignment rule is used.<br>To find the ID for a given assignment rule, query the AssignmentRule object (specifying `RuleType="leadAssignment"`), iterate through the returned AssignmentRule records, find the one you want to use, retrieve its ID, and then specify its ID in this field in the AssignmentRuleHeader. |
| `useDefaultRule` | boolean | Specifies whether to use the default rule for rule-based assignment (`true`) or not (`false`). Default rules are assigned in the user interface. |

## Java Sample

The following Java sample shows how to automatically assign a newly created lead.

```
package wsc;

import com.sforce.soap.enterprise.Connector;
import com.sforce.soap.enterprise.EnterpriseConnection;
import com.sforce.ws.ConnectionException;
import com.sforce.ws.ConnectorConfig;
import com.sforce.soap.enterprise.sobject.Lead;
import com.sforce.soap.enterprise.QueryResult; 
import com.sforce.soap.enterprise.SaveResult; 
import com.sforce.soap.enterprise.sobject.SObject;

public class LeadAssignment {

    static final String USERNAME = "REPLACE USER NAME";
    static final String PASSWORD = "REPLACE PASSWORD";
    static EnterpriseConnection connection;

    static LeadAssignment _leadAssignment;

    // Main
    public static void main(String[] args)
    { 
        // Establish connection and login
        ConnectorConfig config = new ConnectorConfig();
        config.setUsername(USERNAME);
        config.setPassword(PASSWORD);
        try {
            connection = Connector.newConnection(config);
            System.out.println("Logged in, endpoint: " + config.getAuthEndpoint());
        } catch (ConnectionException e1) {
            e1.printStackTrace();
        } 

        // Create lead 
        _leadAssignment = new LeadAssignment(); 
        try { 
            _leadAssignment.CreateLead(); 
        } catch (Exception e) { 
            e.printStackTrace(); 
        } 

        // Logout
        try {
            connection.logout();
            System.out.println("Logged out");
        } catch (ConnectionException ce) {
            ce.printStackTrace();
        }	            
    }

    public void CreateLead() throws ConnectionException
    {    	
        // Create a new Lead and assign various properties 
        Lead lead = new Lead(); 

        lead.setFirstName("Joe"); 
        lead.setLastName("Smith"); 
        lead.setCompany("ABC Corporation"); 
        lead.setLeadSource("API"); 
        // The lead assignment rule will assign any new leads that 
        // have "API" as the LeadSource to a particular user 

        // In this sample we will look for a particular rule and if found 
        // use the id for the lead assignment. If it is not found we will 
        // instruct the call to use the current default rule. You can't use 
        // both of these values together. 
        QueryResult qr = connection.query("SELECT Id FROM AssignmentRule WHERE Name = " +
                             "'Mass Mail Campaign' AND SobjectType = 'Lead'"); 
        if (qr.getSize() == 0) {
            connection.setAssignmentRuleHeader(null, true);
        } else {
            connection.setAssignmentRuleHeader(qr.getRecords()[0].getId(), false);
        }         

        // Every operation that results in a new or updated lead will 
        // use the specified rule until the header is removed from the 
        // connection. 
        SaveResult[] sr = connection.create(new SObject[] {lead}); 
        for (int i=0;i<sr.length;i++) { 
            if (sr[i].isSuccess()) {
                System.out.println("Successfully created lead with id of: " + 
                                   sr[i].getId() + ".");
            } else {
                System.out.println("Error creating lead: " + 
                                   sr[i].getErrors()[0].getMessage());
            }
        } 		

        // This call effectively removes the header, the next lead will 
        // be assigned to the default lead owner. 
        connection.clearAssignmentRuleHeader();
    }    
}
```

## C# Sample

The following C# sample shows how to automatically assign a newly created lead.

```
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.ServiceModel;
using LeadSample.sforce;

namespace LeadSample
{
    class LeadAssignment
    {
        private static SoapClient client;
        private static SoapClient apiClient;
        private static SessionHeader header;
        private static LoginResult loginResult;
        private static readonly string Username = "REPLACE USERNAME";
        private static readonly string Password = "REPLACE PASSWORD AND SECURITY TOKEN";

        // Create the proxy binding and login
        private LeadAssignment()
        {
            client = new SoapClient();

            try
            {
                loginResult = client.login(null, Username, Password);
            }
            catch (Exception e)
            {
                Console.WriteLine("Unexpected login error: " + e.Message);
                Console.WriteLine(e.StackTrace);
                return;
            }
            // Access API endpoint and create new client
            header = new SessionHeader();
            header.sessionId = loginResult.sessionId;
            apiClient = new SoapClient("Soap", loginResult.serverUrl);
        }

        [STAThread]
        static void Main(string[] args)
        {
            LeadAssignment leadAssignment = new LeadAssignment();
            try
            {
                leadAssignment.CreateLead();
            }
            catch (Exception e)
            {
                Console.WriteLine(e.Message);
                Console.WriteLine(e.StackTrace);
                Console.WriteLine(e.InnerException);
            }
            // logout
            client.logout(header);
        }

        public void CreateLead()
        {
            // Create a new Lead and assign various properties
            Lead lead = new Lead();

            lead.FirstName = "John";
            lead.LastName = "Brown";
            lead.Company = "ABC Corporation";
            lead.LeadSource = "Advertisement";
            // Setting the lead source for a pre-existing lead assignment rule. This 
            // rule was created outside of this sample and will assign any new leads
            // that have "Advertisement" as the LeadSource to a particular user.

            // Create the assignment rule header and add it to the proxy binding
            AssignmentRuleHeader arh = new AssignmentRuleHeader();

            // In this sample we will look for a particular rule and if found
            // use the id for the lead assignment. If it is not found we will
            // instruct the call to use the current default rule. Both these
            // values can't be used together.
            QueryResult qr = null;
            string query = "SELECT Id FROM AssignmentRule WHERE Name = " +
                "'Mass Mail Campaign' AND SobjectType = 'Lead'";
            try
            {
                LimitInfo[] limitArray = apiClient.query(
                    header, // sessionheader
                    null,   // queryoptions
                    null,   // mruheader
                    null,   // packageversionheader
                    query,  // SOQL query
                    out qr);
            }
            catch (Exception e)
            {
                Console.WriteLine("Unexpected query error: " + e.Message);
                Console.WriteLine(e.StackTrace);
            }
            if (qr.size == 0)
            {
                arh.useDefaultRule = true;
            }
            else
            {
                arh.assignmentRuleId = qr.records[0].Id;
            }

            // Create the lead using our Assignment Rule header
            LimitInfo[] li;
            SaveResult[] sr;
            apiClient.create(
                header, // sessionheader
                arh,    // assignmentruleheader
                null,   // mruheader
                null,   // allowfieldtrunctionheader
                null,   // disablefeedtrackingheader
                null,   // streamingenabledheader
                null,   // allornoneheader
                null,   // duplicateruleheader
                null,   // localeoptions
                null,   // debuggingheader
                null,   // packageversionheader
                null,   // emailheader
                new sObject[] { lead },
                out li,
                out sr);
            foreach (SaveResult s in sr)
            {
                if (s.success)
                {
                    Console.WriteLine("Successfully created Lead with ID: {0}", s.id);
                }
                else
                {
                    Console.WriteLine("Error creating Lead: {0}", s.errors[0].message);
                }
            }
        }
    }
}
```

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LeadChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 44.0.

- [LeadFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 18.0.

- [LeadHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [LeadOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-leadownersharingrule.md)

- [LeadShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-leadshare.md)

