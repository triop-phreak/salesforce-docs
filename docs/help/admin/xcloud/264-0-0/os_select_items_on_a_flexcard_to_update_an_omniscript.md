---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acb6a24d54c87520fa59ead67c733e114f67f099c563a1c3a5a03f3cc584741f
title: Let Users Update an Omniscript by Selecting Records on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_select_items_on_a_flexcard_to_update_an_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_select_items_on_a_flexcard_to_update_an_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f3dabc1d595a1cc1e0bf927dabaec55fce51480744971c9a148bf9fa5c0cde4
description: For the managed package runtime, let users select records in a list on a Flexcard by using the Select Cards action. For example, users can add and remove multiple shopping cart items, or select and deselect one or more cases from a list. When users click a Select Cards action, the selectcards_{listname} event fires and the selected record is added to a list whose name you can define. The Omniscript's data JSON is updated with the list of selected records.
products:
  - Omnistudio
release: "264"
---
# Let Users Update an Omniscript by Selecting Records on a Flexcard (Managed Package)

For the managed package runtime, let users select records in a list on a Flexcard by using the Select Cards action. For example, users can add and remove multiple shopping cart items, or select and deselect one or more cases from a list. When users click a Select Cards action, the selectcards\_{listname} event fires and the selected record is added to a list whose name you can define. The Omniscript's data JSON is updated with the list of selected records.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224278e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d224278e46 ">
              <p style="margin-bottom:0;">Available beginning Summer '21.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note All actions with a Type of Select Card on the same Flexcard use the same list, even if you give the actions different names. When you enter values in the fields Selected Cards List Name, Selectable Mode, or Selectable Field, those values are populated across all Select Card actions on the Flexcard.

1. In the Flexcard designer, drag an Action element, a Block element, or a Toggle element from the Build panel into a state. If you use a Block or a Toggle element, add an action to the element.
    
    The Block element supports the Select Cards action in Winter ’22 and later.
2. In the Action Type field, select **Card**.
3. In the Type field, select **Select Cards**.
4. In the Selected Cards List Name field, enter a name for the list where you want to add selected records. To use the default name, `selectedcards`, leave the field blank.
    
    When you create an event listener to listen for the `selectcards_` event, the list name must be all lowercase and alphanumeric, and it can’t include spaces. See step 7.
5. In the Selectable Mode field, set how many records users can select by selecting **Single** or **Multiple**.
6. (Optional) To preselect a card in the list, click in the Selectable Field field and select a data field. The data field must have a value of true or false. When the value is true, then the record is selected by default.
    
    For example, let's say you want to send a list of escalated case records to an Omniscript. To preselect escalated cases, enter IsEscalated in the Selectable Field field. In Preview, all cards where IsEscalated is true are selected.
    
    ![Select Cards Action Selectable Field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/select_cards_selectable_field_png.png)
    
    ![Preview Select Cards Action Selectable Field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/preview_select_cards_selectable_field.png)
7. Create the custom event listener that executes the Update Omniscript action, which passes the selected records list to the Omniscript.
    
    1. In the Setup panel, next to Event Listener, click **\+ Add New** and select the Event Type **Custom**.
    2. In the Event Name field, enter the event `selectcards_` and then the name you entered in the Selected Cards List Name field. For example, selectcards\_selectedcaseslist. If the Selected Cards List Name field is blank, use the default name, `selectedcards`. For example, selectcards\_selectedcards.
    3. Select the Action Type **Update Omniscript**.
    4. In the Input Parameters section, click **\+ Add New**. In the Key field, enter a name for the data node to pass to the Omniscript. For example, selected.
    5. In the Value field, enter the name that you entered in the Selected Cards List Name field as a variable. For example, {selectedcaseslist}.
    
    ![FlexCards Select Cards Action Custom Event](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_select_cards_action_custom_event.png)
8. (Optional) Configure other options common to action properties.
9. In the Setup panel, select **Omniscript Support**.
10. To preview and test your action before publishing the Flexcard, click the Preview tab.
    
    In Winter ’22 and later, click the select card action on the canvas, under \_flex in the cards object in the data JSON, and look for `isSelected: true`.
    
    ![FlexCards Select Cards Action Preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_select_cards_action_preview.png)
    
    If you entered a data field in the Selectable Field field, see Step 6.
11. Click **Activate**.
12. Embed your Flexcard in an Omniscript as a custom LWC.
    
    ![FlexCards Select Cards Action OS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_select_cards_action_os.png)