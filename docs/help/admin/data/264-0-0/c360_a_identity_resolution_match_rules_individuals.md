---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c7a7f54f8ecfeb4fe4698b07cb1f9ec01d13c34acb28684c6e76df31c463c9c
title: Match Rules for Individuals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_match_rules_individuals.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_rules_individuals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5faf491f2c1065700d6816d0db466c2abeea112983995c971d0b923b6026c414
description: Identity resolution provides four preconfigured default match rules based on Individual First Name and Individual Last Name combined with other common data. You can combine default and custom rules in a ruleset to create multiple ways for records to match.
products:
  - Data 360
release: "264"
---
# Match Rules for Individuals

Identity resolution provides four preconfigured default match rules based on Individual First Name and Individual Last Name combined with other common data. You can combine default and custom rules in a ruleset to create multiple ways for records to match.

## Default Match Rules for Individuals

Default match rules allow you to quickly select one of the four common match rule configurations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

Identity resolution will match records that have the same Individual.Id, even if you don't create a rule to match them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42351e50">Match Rule Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42351e53">Match Criteria</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Match Rule Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42351e50 ">Fuzzy Name and Normalized Email</td>

            <td data-label="Match Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d42351e53 ">
              <ul>
                <li>Individual - First Name (Fuzzy - Medium Precision)</li>

                <li>Individual - Last Name (Exact)</li>

                <li>Contact Point Email - Email Address (Exact Normalized)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Match Rule Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42351e50 ">Fuzzy Name and Normalized Phone</td>

            <td data-label="Match Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d42351e53 ">
              <ul>
                <li>Individual - First Name (Fuzzy - Medium Precision)</li>

                <li>Individual - Last Name (Exact)</li>

                <li>Contact Point Phone - Formatted E164 Phone Number (Exact Normalized)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Match Rule Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42351e50 ">Fuzzy Name and Normalized Address</td>

            <td data-label="Match Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d42351e53 ">
              <ul>
                <li>Individual - First Name (Fuzzy - Medium Precision)</li>

                <li>Individual - Last Name (Exact)</li>

                <li>Contact Point Address - Address Line 1 (Exact Normalized)</li>

                <li>Contact Point Address - City (Exact)</li>

                <li>Contact Point Address - Country (Exact Normalized)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Match Rule Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42351e50 ">Fuzzy Name and Normalized Phone and Normalized Email</td>

            <td data-label="Match Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d42351e53 ">
              <ul>
                <li>Individual - First Name (Fuzzy - Medium Precision)</li>

                <li>Individual - Last Name (Exact)</li>

                <li>Contact Point Phone - Formatted E164 Phone Number (Exact Normalized)</li>

                <li>Contact Point Email - Email Address (Exact Normalized)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Custom Match Rules for Individuals

Configure custom match rules to meet use cases that aren't covered by the default match rules, for example, when better matches could be made using Party Identification data or other identifiers such as device. Consider adding some of these criteria to your custom match rule.

When configuring custom match rules, select an object, field, and match method for each criteria. Depending on field type, some match methods aren't available.

To allow a match to be made when a field is empty, select Match on Blank.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_warning.png)

Warning Carefully consider the value of allowing empty fields to match. Selecting this option can result in low match quality or unusably large profiles when applied to the wrong fields or when data quality is low.

To require that a match be made only when two pieces of data use the same case, select Case Sensitive. For example, suppose you want to identify matches based on the 15-digit CRM ID. Since the original data is case-sensitive, case insensitive matching could result in matching errors. In this case, accurate matching requires that case sensitivity be respected.

## Match Individuals on Party Identification

If your source data includes strong account identifiers, consider creating a match rule based on party identifiers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note We recommend using party identifiers only if you have strong data governance practices in place for your party identification data.

This match rule will allow matching based on party identification.

- (Exact match) Party Identification.Identification Number

If you suspect data quality issues with the Identification Number field, you can increase the matching reliability of party identifier matches by also considering the individual’s name.

- (Exact Match) PartyIdentification.IdentificationNumber
- (Fuzzy - Medium Precision) Individual.First Name
- (Exact match) Individual.Last Name

## Match Individuals on Device

Matching based on an exact device lets identity resolution detect matches across profiles created on the same device. The matching algorithm compares Advertiser IDs (Apple’s IDFA or Android’s AAID) to determine a match.

Using the Advertiser Id lets you unify records such as:

- Records across apps and Mobile Push
- Records created by multiple apps by one customer
- Records across apps and offline files, like media logs

This match rule will allow matching on device.

- (Exact Match) Device.AdvertiserId

To strengthen matching, add the device type and operating system as match criteria.

- (Exact Match) Device.AdvertiserId
- (Exact Match) Device.OperatingSystem

To strengthen matching, you can also include the device type and operating system as match criteria.

To match on device, map the Advertiser Id field in the Device object. The Device object must be related to a Contact Point App object through a Device field, which in turn is related to the Individual object through the Party field.

Optionally, map the device type and operating system to include in the match rule.

- **[Anonymous and Known Profiles in Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_summary_anonymous_vs_known_profiles.htm&release=264.0.0&type=5)**  
    A unified individual profile is considered known if any source profile was designated as known in the source data. A unified individual profile created only from anonymous source profiles is considered an anonymous unified profile. Account profiles are always known profiles.