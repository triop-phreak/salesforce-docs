---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f63e55c25a335e2a849572195989d5398669d6b9439e455fbd3ea88bc4bdb3b
title: Lookup Filter Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_lookup_filters_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c84c6391a49bd771b38ab7e6facf8641e12597f7499589f497dbb0bb72ae5f97
description: Various examples for record types, record status, roles, and complex configurations in lookup filters.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Lookup Filter Examples

Various examples for record types, record status, roles, and complex configurations in lookup filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163681e65">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163681e65 ">To define lookup filters:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163681e65 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Record Types in Lookup Filters

If the value of a relationship field should only consist of records with a particular record type, specify the record type in a lookup filter. For example, if the Account Name field on opportunities should only have accounts with a Customer Account custom record type, define the following lookup filter to restrict users to only creating or editing opportunities associated with accounts that have a Customer Account record type, excluding accounts with Partner Account and Competitor Account record types:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:28.49002849002849%"> <col style="width:71.5099715099715%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd><samp class="parmname">Account Name: Account Record Type</samp> equals value Customer Account</kbd></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Error Message</td><td class="slds-cell-wrap" style="vertical-align:top;">Account does not exist or is not a customer account.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td><td class="slds-cell-wrap" style="vertical-align:top;">You can only associate customer accounts to an opportunity. Search results only display customer accounts.</td></tr></tbody></table>

## Record Status in Lookup Filters

If the value of a relationship field should only consist of records with particular status, specify the status in a lookup filter. For example, consider a Job Application object with a relationship field that points to the Position object. If the relationship field should only have open positions, define the following lookup filter to restrict users to only creating or editing job applications for positions with the Status field set to Open:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:19.493177387914233%"> <col style="width:80.50682261208577%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd><samp class="parmname">Position: Status</samp> equals value Open</kbd></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Error Message</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>Position does not exist or is not an open position.</kbd></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>You can associate only open positions with job applications. Search results display open positions only.</kbd></td></tr></tbody></table>

## Profiles in Lookup Filters

When a business rule does not apply to users with every profile, use the `Current User Profile` global variable fields to define lookup filters that only affect users with a particular profile.

For example, the following lookup filter on the Case object Account Name field restricts users with a “Domestic Sales” profile to only creating or editing opportunities associated with accounts that have a billing country of “USA” while allowing other users to associate opportunities with any account:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.008403361344538%">
          <col style="width:78.99159663865547%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>
                  <kbd><samp class="parmname">Current User Profile: Name</samp> equals value
                    Domestic Sales</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Account Name: Billing Country</samp> equals value
                    USA</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Current User Profile: Name</samp> not equal to value
                    Domestic Sales</kbd>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Logic</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <code>(1 AND 2) OR 3</code>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Custom Error Message</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Account does not exist or the account billing country is not USA.
                Domestic sales reps can only create opportunities for accounts in the United
                States. </kbd>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Search results show only United States accounts in the for domestic
                sales representatives.</kbd>
            </td>

          </tr>
        </tbody>
      </table>

You can modify the above example to simultaneously restrict users with a “Global Sales” custom profile to only associating opportunities to accounts with a non-US billing country:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.980815347721823%">
          <col style="width:76.01918465227818%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>
                  <kbd><samp class="parmname">Current User Profile: Name</samp> equals value Global
                    Sales</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Account Name: Billing Country</samp> not equal to
                    value USA</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Current User Profile: Name</samp> equals value
                    Domestic Sales</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Account Name: Billing Country</samp> equals value
                    USA</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Current User Profile: Name</samp> not equal to value
                    Global Sales, Domestic Sales</kbd>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Logic</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <code>(1 AND 2) OR (3 AND 4) OR 5</code>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Custom Error Message</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Account does not exist or the account billing country is not in your
                sales area. Sales reps can only create opportunities for accounts in their sales
                area.</kbd>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Search results only display accounts in your
                region.</kbd>
            </td>

          </tr>
        </tbody>
      </table>

If you do not include line 5 in the filter criteria, users who are not in Global Sales or Domestic Sales cannot select or save any values on account records.

## Roles in Lookup Filters

When a business rule does not apply to users in every role, use the `Current User Role` global variable fields to define lookup filters that only affect users with particular roles. For example, in a recruiting application that has a Position object with a lookup field to a Compensation Package object, you can restrict users from editing or creating positions that have an executive compensation plan unless they are executive administrators or vice presidents. To do this, define the following lookup filter on the Position object Compensation Package Name field:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.525198938992045%">
          <col style="width:73.47480106100795%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>
                  <kbd><samp class="parmname">Current User Role: Name</samp> does not start with
                    value VP</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Current User Role: Name</samp> does not equal value
                    Executive Administrator</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Compensation Package: Plan Type</samp> does not equal
                    value Executive</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Current User Role: Name</samp> starts with value
                    VP</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Current User Role: Name</samp> equals value Executive
                    Administrator</kbd>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Logic</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <code>((1 OR 2) AND 3) OR (4 OR 5)</code>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Custom Error Message</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>The compensation plan does not exist, or you have selected an
                executive compensation plan but do not have access to create executive
                positions.</kbd>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Search results only display compensation plans that are relevant to
                positions you are allowed to create.</kbd>
            </td>

          </tr>
        </tbody>
      </table>

Include the condition you are testing and the opposite condition. In this example, lines 1, 2, and 3 of the filter criteria ensure that users who are not VPs or Executive Administrators _cannot_ select Executive compensation plans, while lines 4 and 5 ensure that VPs and Executive Administrators _can_ select Executive compensation plans.

## Blank Values in Lookup Filters

Your lookup filter criteria might reference a field that users often leave blank. You can design your lookup filter criteria to accept blank values by using the **Add Filter Logic** in the filter criteria to create an OR condition. For example, if you have a Partner Contact custom field on opportunities, restrict the field to only allow contacts that are associated to an account with a Partner Account record type, or private contacts not associated with any account.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.027027027027025%">
          <col style="width:72.97297297297297%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>
                  <kbd><samp class="parmname">Partner Contact: Account: Account Record Type </samp>
                    equals value <samp class="parmname">Partner Account </samp></kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Partner Contact: Account: Account Name</samp> equals
                    value </kbd>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Logic</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <code>1 OR 2</code>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Custom Error Message</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>The partner contact must be associated with a partner account, or
                must be a private contact.</kbd>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Search results only display contacts from partner accounts or your
                private contacts.</kbd>
            </td>

          </tr>
        </tbody>
      </table>

## User IDs in Lookup Filters

Using user IDs in optional lookup filters can significantly improve user efficiency by first showing lookup search dialog results that are most relevant to the user while still allowing users to see all results if necessary. For example, on a lookup field to accounts, you can create an optional lookup filter that restricts the search results to accounts that the user owns in the search lookup dialog results. If the user is looking for an account that someone else owns, the user can remove the filter.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd><samp class="parmname">Current User: User ID</samp> equals Field <samp class="parmname">Account: Owner ID</samp></kbd></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>By default, search results only display accounts you own. To search all accounts, click “Show all results.”</kbd></td></tr></tbody></table>

## Simple Dependent Lookups

If the value of a relationship field should depend on the value of another relationship field on the current record, specify the field to field comparison in the criteria. For example, if the case Contact Name field should only have contacts associated to the account specified in the case Account Name field, use the following lookup filter:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:21.50537634408602%"> <col style="width:78.49462365591397%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd><samp class="parmname">Contact Name: Account ID</samp> equals field <samp class="parmname">Case: Account ID</samp></kbd></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Error Message</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>Contact does not exist or is not associated to the case account.</kbd></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>Search results only display contacts associated to the case account.</kbd></td></tr></tbody></table>

When comparing lookup fields in lookup filter criteria, Salesforce always uses the ID of the relationship field, not the name.

## Complex Lookup Filters and Dependent Lookups

Achieving complex business rules with lookup filters often involves combing your rules with filter logic and fields of various types. For example, consider an app for booking conference rooms that has the following data model:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.96503496503497%">
          <col style="width:65.03496503496503%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163681e779">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163681e782">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d163681e779 ">Meeting</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d163681e782 ">
              <ul>
                <li>
                  <samp class="parmname">Meeting Name</samp>
                </li>

                <li><samp class="parmname">Office</samp> lookup to the Office object</li>

                <li><samp class="parmname">Projector Required</samp> checkbox</li>

                <li><samp class="parmname">Number of Participants</samp> number field</li>

                <li><samp class="parmname">Conference Room</samp> lookup to the Conference Room object</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d163681e779 ">Conference Room</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d163681e782 ">
              <ul>
                <li>
                  <samp class="parmname">Conference Room Name</samp>
                </li>

                <li><samp class="parmname">Has Projector</samp> checkbox</li>

                <li><samp class="parmname">Number of Seats Available</samp> number field</li>

                <li><samp class="parmname">Conference Room Location</samp> lookup to the Office object</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d163681e779 ">Office</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d163681e782 ">
              <ul>
                <li>
                  <samp class="parmname">Office Name</samp>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The following lookup filter on the meeting Conference Room field restricts the valid values to conference rooms that have a projector if the meeting requires one, as well as the necessary number of seats:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.47252747252747%">
          <col style="width:72.52747252747253%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>
                  <kbd><samp class="parmname">Meeting: Projector Required</samp> equals field
                    <samp class="parmname">Meeting Conference Room: Has Projector</samp></kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Meeting: Projector Required</samp> equals value
                    False</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Conference Room: Number of Seats Available</samp>
                    greater or equal field <samp class="parmname">Meeting: Number of
                      Participants</samp></kbd>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Logic</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <code>(1 OR 2) AND 3</code>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Custom Error Message</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Conference room not found or is insufficient for your
                meeting.</kbd>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Search results only display conference rooms that can support your
                meeting requirements.</kbd>
            </td>

          </tr>
        </tbody>
      </table>

To refine the valid values even further, incorporate the office where the conference room is located:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.93765586034913%">
          <col style="width:75.06234413965088%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Criteria</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>
                  <kbd><samp class="parmname">Meeting: Projector Required</samp> equals field
                    <samp class="parmname">Meeting Conference Room: Has Projector</samp></kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Meeting: Projector Required</samp> equals value
                    False</kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Conference Room: Number of Seats Available</samp>
                    greater than field <samp class="parmname">Meeting: Number of
                      Participants</samp></kbd>
                </li>

                <li>
                  <kbd><samp class="parmname">Meeting: Office</samp> equals <samp class="parmname">Field
                      Conference Room: Conference Room Location</samp></kbd>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Filter Logic</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <code>(1 OR 2) AND 3 AND 4</code>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Custom Error Message</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Conference room not found or is insufficient for your
                meeting.</kbd>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lookup Window Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <kbd>Search results only display conference rooms that can support your
                meeting requirements.</kbd>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Considerations for Lookup Filters](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_notes.htm&release=264.0.0&type=5 "Follow these guidelines when creating lookup filters.")