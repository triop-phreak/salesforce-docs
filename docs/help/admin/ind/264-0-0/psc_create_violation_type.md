---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b14202d0a83318c4992548d120aab04d89ba9c640e2b2c8d6f6eaf2a71815d35
title: Create Violation Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_violation_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_violation_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9245f10b24e1e88cbd668af92e896927dae34d6b79fbfc671ef9b0a4672c2bb8
description: Represent the various types of violations recorded during inspections for license and permit applications.
products:
  - Public Sector
release: "264"
---
# Create Violation Types

Represent the various types of violations recorded during inspections for license and permit applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106231e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106231e60 ">To create violation types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106231e60 ">Public Sector Access OR Public Sector Field Access</td>

          </tr>
        </tbody>
      </table>

Violation types represent the ways in which a business or site fails to comply with a regulatory code. On a site visit, as an inspector goes through their assessment tasks, they record the conditions that reflect regulatory code violations. Every violation type has a type and a severity. Examples of violation types include:

- No professional license displayed for a barber in a salon establishment
- Storage of chemical supplies in public restroom
- Failure to keep plumbing fixtures clean and free from cracks and disrepair

By default, for Type, Public Sector includes the picklist values Health and Safety, Electrical, and Building. The Severity field includes the picklist values Issue, Minor Violation, and Major Violation. If desired, before you create violation types, customize or create Type or Severity values. See [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US).

To create a violation type:

1. From the App Launcher, find and select **Violation Types**.
2. Click **New**.
3. Enter a name. For example, enter No identifiable professional license on display.
4. Select a type. For example, select **Building**.
5. Select a severity. For example, select **Minor Violation**.
6. Save your changes.
    
    Next, relate the violation type to an assessment indicator.
7. On the violation type record page, go to the Violation Type Assessment Indicators related list.
8. Click **New**.
9. Search for and select the assessment indicator definition that corresponds to the violation type. For example, select **Is the license for each barber at the establishment displayed in a conspicuous place?**
10. Save your changes.