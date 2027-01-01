---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91a2ff63e840efe97c5a1d7f2722e8d78f0155c5900a4482a70f7f63f585ddb4
title: Create a Sharing Set for Experience Cloud Site Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_setting_light_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14c38030c3cfc750c90beaaf8d6e8b6677611613e2c0184a7d9b82e8e71ad080
description: Give Experience Cloud site users access to records using sharing sets. A sharing set grants site users access to any record associated with an account or contact that matches the user’s account or contact. You can grant access to records via access mapping, which defines access for each object in the sharing set. Access mappings support indirect lookups from the user and target record to the account or contact. For example, grant site users access to all cases related to an account that’s identified on the user’s contact records. A sharing set applies across all sites that a user is a member of. Record access granted to users via a sharing set isn’t extended to their superiors in the role hierarchy.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create a Sharing Set for Experience Cloud Site Users

Give Experience Cloud site users access to records using sharing sets. A sharing set grants site users access to any record associated with an account or contact that matches the user’s account or contact. You can grant access to records via access mapping, which defines access for each object in the sharing set. Access mappings support indirect lookups from the user and target record to the account or contact. For example, grant site users access to all cases related to an account that’s identified on the user’s contact records. A sharing set applies across all sites that a user is a member of. Record access granted to users via a sharing set isn’t extended to their superiors in the role hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25771e81">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25771e81 ">To create or update sharing sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25771e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Digital Experiences in the Quick Find box, then select **Digital Experiences** | **Settings**.
2. In the Sharing Sets related list, click **New** to create a sharing set, or click **Edit** to edit a sharing set.
3. In the Sharing Set Edit page, fill in the **Label** and **Sharing Set Name** fields. **Label** is the sharing set label as it appears on the user interface. **Sharing Set Name** is the unique name used by the API.
4. Enter a description.
5. Select the profiles of the users to whom you want to provide access. You can have one sharing set per profile only.
6. Select the objects you want to grant access to. You can use sharing sets with these objects.
    
    - Account (Account sharing sets can control access to Contract, Entitlement, and OrderItem objects.)
    - AdvAccountForecastFact
    - AdvAcctForecastSetPartner
    - AntiCorruptionInitSum
    - Assessment
    - AssessmentQuestion
    - AssessmentQuestionAssignment
    - AssessmentQuestionResponse
    - AssessmentQuestionSet
    - Asset
    - AuthApplicationAsset
    - AuthApplicationPlace
    - AuthLocationAccessSchedule
    - Award
    - BusinessLicense
    - BusinessLicenseApplication
    - BusinessMilestone
    - BusRegAuthTypeDependency
    - Campaign
    - Case
    - Claim
    - ClaimCoverage
    - ClaimRecoveryDocumentEnvelope
    - CommissionSchedule
    - ComplaintCase
    - Contact
    - CourseOffering
    - CourtAction
    - Custom Objects
    - CustomerProperty
    - DisclsReportingPeriod
    - DivrsEquityInclSum
    - DocumentTemplate
    - DocumentTemplateClause
    - EconomicPerformanceSum
    - EmpBenefitSummary
    - EmployeeDemographicSum
    - EmployeeDevelopmentSum
    - EnrolleeBenefit
    - Examination
    - FinancialDeal
    - FinancialDealParty
    - FinancialDealProduct
    - FulfillmentOrder
    - GeneratedDocument
    - GoalDefinition
    - GovtFinancialAsstSum
    - Individual
    - IndividualApplication
    - InfoAuthorizationRequest
    - InsurancePolicy
    - Interaction
    - InteractionSummary
    - Knowledge (Sharing for Knowledge is available only when the Knowledge standard sharing org preference is enabled.)
    - Lead (Contact Salesforce Customer Support to enable.)
    - LoyaltyProgramPartner
    - MfgProgramCpntFrcstFact
    - MfgProgramForecastFact
    - MfgProgramVariantFrcstFact
    - MultipartyInfoAuthRequest
    - OmniProcessAsmtQuestionVer
    - Opportunity
    - Order
    - OrderSummary
    - OrgIncidentSummary
    - PartnerFundAllocation
    - PartnerFundClaim
    - PartnerFundRequest
    - PartnerMarketingBudget
    - PartyIncome
    - PaymentRequest
    - PersonEducation
    - PersonExamination
    - PersonLifeEvent
    - Polygon
    - PreliminaryApplicationRef
    - ProcessException
    - Producer
    - ProducerCommission
    - PublicComplaint
    - PublicProgram
    - RebateMemberProductAggregate
    - RebateProgram
    - RebateProgramMember
    - RecordAlert
    - RegulatoryCodeViolation
    - RegulatoryTrxnFee
    - RevenueTransactionErrorLog
    - SalesAgreement
    - SecuritiesHolding
    - ServiceAppointment
    - ServiceContract
    - SocialContributionSum
    - TaxDisclosureSummary
    - TrainingCourseParticipant
    - TrnCourse
    - UnitOfMeasureConversion
    - User
    - WorkOrder
    - WorkerCompCoverageClass
    
    The Available Objects list excludes:
    
    - Objects with an org-wide sharing setting of Public Read/Write
    - Custom objects that don't have an account or contact lookup field
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note Sharing sets for contacts, cases, and opportunities don’t automatically grant access to these objects’ parent accounts. To grant access, include the account in the sharing set as well.
7. In the Configure Access section, click **Set Up** or **Edit** next to an object name to configure access for the selected profiles, or click **Del** to remove access settings for an object. A sharing set can have only one access mapping per object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note Objects with **Set Up** in the Action column aren’t configured for high-volume user access. Until you configure an object, high-volume users have limited or no access to its records.
8. Grant access based on an account or contact lookup.
    
    - To determine the account or contact lookup on the user, select a value in the User dropdown list.
    - To determine the account or contact lookup on the target object, select a value in the Target Object field.
    
    For example, to grant access to all cases associated with an account identified on the user’s contact record, select Contact.Account and then Account.
    
    If you created a user from a contact to multiple accounts, you can grant access to all records with a lookup to any accounts related to that contact. Select Contact.RelatedAccount and Account respectively, and make sure that the relevant account-contact relationships are active.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note Both selected fields must point to either an account or contact. For example, Contact.Account and Entitlement.Account both point to an account.
9. Choose an access level of Read Only or Read/Write. (If the object's organization-wide sharing setting is Public Read Only, then only Read/Write is available.)
10. Click **Update**, then click **Save**.

After creating a sharing set, create share groups to give internal users access to records created by high-volume site users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Share groups functionality isn’t available to users with Customer Community Plus and Partner Community licenses.

Learn more about site-specific sharing in this video.

- **[Use Share Groups to Share Records Owned by High-Volume Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_sharing_light_users.htm&release=264.0.0&type=5)**  
    Share groups allow you to share records owned by high-volume Experience Cloud site users with authenticated internal and external users.

#### See Also

- [About High-Volume Community or Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_about_hvpu.htm&release=264.0.0&type=5 "High-volume community or site users in Experience Cloud are limited-access users intended for orgs that have thousands to millions of users.")
- [Set Up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&type=5&language=en_US)
- [Configure Digital Experiences Settings](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_settings.htm&type=5&language=en_US)