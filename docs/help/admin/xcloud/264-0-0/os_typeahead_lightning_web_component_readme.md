---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0084f2c8f46003baea32aae61b2c4c566ac701f9462554bdad7d832388a9a67c
title: Typeahead Lightning Web Component ReadMe (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_typeahead_lightning_web_component_readme.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_typeahead_lightning_web_component_readme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f20b4e0fc3f43700942ae0b672790347cd814b06cbe8e6097dc7e9ed432867d2
description: For the managed package runtime, this page contains a Typeahead LWC ReadMe for each Vlocity release.
products:
  - Omnistudio
release: "264"
---
# Typeahead Lightning Web Component ReadMe (Managed Package)

For the managed package runtime, this page contains a Typeahead LWC ReadMe for each Vlocity release.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Vlocity Insurance and Health Winter '20 and Vlocity CME Spring '20

## c/typeahead

Slots: iconLeft, iconRight, lastItem

Example

```
<c-typeahead label={string}
             options={array}
             theme={"slds"|"nds"}
             onchange={changeHandler}
             onkeyup={keyupHandler}
             icon-name-left={string}
             icon-name-right={string}
             required={boolean}
             disable-filter={boolean}
             remote-source={boolean}>
</c-typeahead>
```

- c/typeahead
    
    - .disableFilter: boolean
    - .remoteSource : boolean
    - isLookupVisible : boolean
    - .input : HTMLInputElement
    - .firstRender : boolean
    - .\_isFocused : boolean
    - .\_validity : ValidityState
    - .\_progressBar : ProgressBar
    - .focusChange(evt)
    - .showLookup(isVisible)
    - .selectOption(evt)
    - .lastItemChange(evt)
    - .updateValue(event)
    - .showHelpMessageIfInvalid()
    - .progressStart()
    - .progressComplete()
    - .progressReset()

- When boolean attribute disable-filter is applied, then no filtering will be appliedto the options array on keyup. For use when backend system is filtering.

Kind: instance property of c/typeahead.

Scope: api (public)

- When boolean attribute remote-source is applied a progress bar will be displayed while options are retrieved.

Kind: instance property of c/typeahead.

Scope: api (public)

- Controls the display of the typeahead's combo box.

Kind: instance property of c/typeahead.

Scope: track (private)

- A reference to the embedded html input. Set in renderedCallback.

Kind: instance property of c/typeahead.

Scope: private

- Used to control the flow of renderedCallback.

Kind: instance property of c/typeahead.

Scope: private

- Used in calculating the visibility of the lookup list.

Kind: instance property of c/typeahead.

Scope: private

- A reference to the embedded html input's validity state.

Kind: instance property of c/typeahead.

## typeahead.\_progressBar : ProgressBar

Kind: instance property of c/typeahead.

## typeahead.focusChange(evt)

Event handler covering both focus and blur events.

Kind: instance method of c/typeahead

Scope: private

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e311">
              <p style="margin-bottom:0;">Param</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e317">
              <p style="margin-bottom:0;">Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Param" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e311 ">
              <p style="margin-bottom:0;">evt</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e317 ">
              <p style="margin-bottom:0;">Event</p>
            </td>

          </tr>
        </tbody>
      </table>

## typeahead.showLookup(isVisible)

Method which controls the visibility of lookup.

Kind: instance method of c/typeahead

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e368">
              <p style="margin-bottom:0;">Param</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e374">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e380">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Param" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e368 ">
              <p style="margin-bottom:0;">isVisible</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e374 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e380 ">
              <p style="margin-bottom:0;">When true lookup list will be visible.</p>
            </td>

          </tr>
        </tbody>
      </table>

## typeahead.selectOption(evt)

Kind: instance method of c/typeahead.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e434">
              <p style="margin-bottom:0;">Param</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e440">
              <p style="margin-bottom:0;">Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Param" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e434 ">
              <p style="margin-bottom:0;">evt</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e440 ">
              <p style="margin-bottom:0;">MouseEvent</p>
            </td>

          </tr>
        </tbody>
      </table>

## typeahead.lastItemChange(evt)

Hides the last item element when no content is passed into the `lastItem` slot.

Kind: instance method of c/typeahead.

Scope: private

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e496">
              <p style="margin-bottom:0;">Param</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e502">
              <p style="margin-bottom:0;">Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Param" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e496 ">
              <p style="margin-bottom:0;">evt</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e502 ">
              <p style="margin-bottom:0;">Event</p>
            </td>

          </tr>
        </tbody>
      </table>

## typeahead.updateValue(event)

Keeps the `_value` up to date with the value of the input.

Kind: instance method of c/typeahead.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e555">
              <p style="margin-bottom:0;">Param</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164721e561">
              <p style="margin-bottom:0;">Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Param" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e555 ">
              <p style="margin-bottom:0;">event</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d164721e561 ">
              <p style="margin-bottom:0;">KeyboardEvent</p>
            </td>

          </tr>
        </tbody>
      </table>

## typeahead.progressStart()

Sets progress bar visibility, and starts progress.

Kind: instance method of c/typeahead.

Scope: api (public)

## typeahead.progressComplete()

Sets progress-bar's progress to 100%

Kind: instance method of c/typeahead.

Scope: private

## typeahead.progressReset()

Hides the progress bar and resets progress.

Kind: instance method of c/typeahead.

Scope: private

## Vlocity Insurance and Health Summer '19 and Vlocity CME Fall '19

The _Typeahead Lightning Web Component_ supplies hints or a list of possible choices based on the text the user enters while filling out a form or performing a search.

## Available c-typeahead Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d164721e666">
              <p style="margin-bottom:0;">Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d164721e672">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d164721e678">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d164721e684">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d164721e690">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">title</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">Adds a title to the typeahead component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">data</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">
              <p style="margin-bottom:0;">array</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">
              <p style="margin-bottom:0;">yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">Contains all available search options.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">theme</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">
              <p style="margin-bottom:0;">slds, nds (Default: slds)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">&nbsp;</td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">Sets the theme for the typeahed component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">value</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">Adds a pre-populated the value to typeahead input.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">Sets label of the typeahead element.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">placeholder</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">Sets the placeholder of the typeahead element.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">This attribute is for internal use only. The form element uses this attribute for syncing.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">icon-name-left</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">Sets the left icon for the typeahead component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">icon-name-right</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">Sets the right icon for the typeahead component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e666 ">
              <p style="margin-bottom:0;">icon-size</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e672 ">
              <p style="margin-bottom:0;">xx-small, x-small, small, medium, large</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e678 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e684 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d164721e690 ">
              <p style="margin-bottom:0;">Sets the size of icon for the typeahead component.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example c-typeahead Component

```
<c-typeahead
  value="Morin"
  data='["Morin", "Banks", "Olivia", "Morina", "Banker", "Adeola"]'
  label="Options"
  placeholder="Select Value"
></c:typeahead>
```