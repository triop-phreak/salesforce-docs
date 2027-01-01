---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c2695fc7f045208ef1e22610e496f98f2a1747357e6e4efe59e94ee25e600e0
title: Configure Provider Search with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_configure_provider_search_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_configure_provider_search_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38fca98a88f60ce4cb189dd69329c2ed40f0dd5457f006248a3120b1abc63eb1
description: Use an AI coding assistant to enable Data Pipelines, map provider data, and turn on criteria-based search. Optionally add public search when the community license is available.
products:
  - Health
release: "264"
---
# Configure Provider Search with AI Skills

Use an AI coding assistant to enable Data Pipelines, map provider data, and turn on criteria-based search. Optionally add public search when the community license is available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159411e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159411e66 ">To set up Provider Search with an AI assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159411e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159411e66 ">To administer Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159411e66 ">Health Cloud Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159411e66 ">To use Data Processing Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159411e66 ">
              <p>Data Pipelines Base User permission set</p>
              <p style="margin-bottom:0;">Assign this permission
                set before you enable Data Pipelines.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159411e66 ">To configure Provider Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159411e66 ">Health Cloud Provider Search permission set</td>

          </tr>
        </tbody>
      </table>

For required products, licenses, and permissions, see [Requirements](https://help.salesforce.com/s/articleView?id=ind.hc_setup_provider_search_with_ai_skills.htm&release=264.0.0&type=5).

Before you begin:

- Complete Health Cloud Basic Setup.
- Enable Person Accounts and Health Cloud Foundation.
- Assign the Data Pipelines Base User permission set.
- Confirm that the admin has the Customize Application user permission and the Health Cloud Foundation and Health Cloud Provider Search permission sets.
- Collect the provider and facility data required for testing.
- Define any fields beyond the standard set that users search, and how provider affiliations appear in search results.
- Connect a supported AI coding assistant to the Headless 360 MCP server. The server requires API version 67.0 or later.

Obtain the Health Cloud Customer Community or Health Cloud Customer Community Plus license to configure guest access. Obtain Einstein for Health Cloud to turn on the AI prerequisites. Building the Patient and Member Services Agent isn't part of this task.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Enabling Provider Search turns off the legacy provider-search sync, and that change can't be undone. This workflow doesn't support legacy Provider Search implementations from before Winter '23. The setup doesn't create record types. Enabling Digital Experiences also can't be undone.

Ask the assistant to set up Provider Search in the connected org. For example, enter “Set up Provider Search.” You can skip a step and return to it later. The workflow detects existing metadata so it doesn't repeat completed configuration. Configure guest search only when Experience Cloud and the community license are available. Salesforce CLI isn't required.

1. Enable Data Pipelines.
    
    Ask the assistant to verify prerequisites and enable Data Pipelines. Confirm that the Data Pipelines Base User permission set is already assigned. Data Processing Engine uses Data Pipelines and the standard Provider Search definition to transform provider and facility records into searchable data.
    
    When this step is complete, Data Pipelines is enabled. Read the Provider Search setting again after enablement. If the org isn't entitled to Provider Search, the setting can appear to turn on and then show as turned off.
2. Prepare provider and facility data.
    
    Create healthcare facility and practitioner records for testing. The setup assistant can create sample records by using Healthcare Provider and Healthcare Practitioner Facility. Use sample data to validate the initial configuration. Prepare and validate real provider data in a sandbox before production deployment.
    
    When this step is complete, the org contains provider and facility records for search testing. Indexing takes a few minutes, up to about 15 minutes on a new org, and runs asynchronously.
3. Configure search mappings for any fields beyond the standard set.
    
    Standard fields are indexed without a Care Provider Search Config record. The sync fills Care Provider Searchable Field. Don't create those records yourself.
    
    To map an additional field, create a custom Text or Text Area field on Care Provider Searchable Field first. Creating the search config fails if that target field doesn't exist. Then provide the organization-specific values.
    
     
    | Record | Mapping rules |
    | --- | --- |
    | Care Provider Search Config | Required values are Master Label, a unique Developer Name, Source Field, and Target Field. The mapped object is Healthcare Provider, which is the default, or Healthcare Practitioner Facility. The source field must belong to that object. The mapping is inactive until you set it to active. |
    | Target field | The target must be a custom Text or Text Area field at least as long as the source. Use Text Area only when the source is a multi-select picklist. One active mapping is allowed for each target. These rules are checked even when the record is inactive. |
    | Care Provider Affiliation Role Config | Required values are Master Label and Developer Name. Provider Role is text of up to 255 characters. Affiliation Type is a restricted picklist whose only value is HospitalAffiliation, and only one record can hold it. Update the existing record instead of adding another. |
    
    When this step is complete, any additional provider and affiliation data is mapped to the fields used by Provider Search.
4. Process and verify search data.
    
    Use the standard Data Processing Engine definition to transform provider and facility records into searchable data. Confirm that test providers appear in search results. Specialty and accepting-new-patients values are filled on the daily run, so results on the first day can look incomplete.
    
    When this step is complete, provider records are processed and returned by Provider Search.
5. Turn on criteria-based search.
    
    The assistant turns on criteria-based search, assigns the permission set, and places the Provider Search component on a record page as the default. The filters this workflow names are provider name, facility name, specialty, and distance. Distance needs a location and a radius, and the facility address must be geocoded. Accepting new patients needs a Panel Open record.
    
    This step doesn't configure an OmniStudio FlexCard, and it doesn't add filters for insurance, gender, language, or sort order.
    
    When this step is complete, internal users can search by the configured criteria.
6. Configure guest-user search if public search is required.
    
    Guest results stay empty unless all four of these are in place: a guest sharing rule for each searched object, guest-profile read access, the index owner saved before the sync, and an active specialty with its type set.
    
    1. Confirm that Experience Cloud and the Health Cloud Customer Community or Health Cloud Customer Community Plus license are available.
    2. Configure an Experience Cloud site.
    3. Configure guest-user access, including a sharing rule for each searched object and read access on the guest profile.
    4. Save the index owner before the sync.
    5. Add the Provider Search experience to the public site.
    6. Verify guest search.
        
        An unauthenticated visitor on the public site can search by facility name, provider name, or specialty and see the test provider's card. Opening hours on result cards, and removal of a provider marked non-searchable after it was indexed, aren't part of this verification.
7. Enable the AI prerequisites only when Einstein for Health Cloud is available.
    
    The assistant turns on Einstein for Health Cloud and Context Service. It doesn't build or activate the Patient and Member Services Agent. Agent setup needs a separate entitlement.
8. Verify the configuration.
    
    Confirm that:
    
    - Health Cloud Basic Setup remains complete.
    - Data Pipelines is enabled, and the Provider Search setting still reads as on.
    - Provider and facility records exist and have been processed.
    - Any additional search mappings follow the field rules.
    - Internal users can find providers by provider name, facility name, specialty, and distance.
    - An unauthenticated visitor can search the public site if guest search is configured.
    - Einstein for Health Cloud and Context Service are on if you enabled the AI prerequisites. The agent itself isn't created by this workflow.

The core configuration provides an internal provider directory that care coordinators and service agents can use to find healthcare providers and facilities by provider name, facility name, specialty, and distance.

Optional capabilities extend the directory to:

- Public search for unauthenticated visitors, when guest access is fully configured
- Additional searchable fields, when you create the target fields and mappings
- Einstein for Health Cloud and Context Service, when you enable the AI prerequisites