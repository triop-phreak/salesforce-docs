---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ab4472b84e1f88a1bdf3797aeddb38aedd9cf99fe932af6a9aaf39d103a71c2
title: Create and Map Data Inside the Custom LWC Element (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_and_map_data_inside_the_custom_lwc_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_and_map_data_inside_the_custom_lwc_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 822092bee2aac3defb0af31119c3703fcaa7348ac1e5e09cd17c903c800401af
description: For the managed package runtime, beginning with Vlocity Insurance and Health and Vlocity CME Summer '20, construct additional data JSON nodes in the Custom LWC element and pass values down from the element into the new JSON nodes using the omniaggregate event.
products:
  - Omnistudio
release: "264"
---
# Create and Map Data Inside the Custom LWC Element (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health and Vlocity CME Summer '20, construct additional data JSON nodes in the Custom LWC element and pass values down from the element into the new JSON nodes using the `omniaggregate` event.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

**Event**: `omniaggregate`

1. Create a custom aggregate function and set the `omniaggregate` event to a variable.
    
    Example:
    
    ```
    customAggregate() {
        const eventName = 'omniaggregate'
    }
    ```
2. Create a variable to store the LWC element's input data.
    
    Example:
    
    ```
    customAggregate() {
        const eventName = 'omniaggregate'
        const data = {
            anyKeyName : 'myElementData'
        };
    }
    ```
3. Construct an object by mapping the data to the key **data**, and an element name to the key **elementId**.
    
    ```
    customAggregate() {
        const eventName = 'omniaggregate' 
        const data = {
            anyKeyName : 'myElementData'
        };
        const detail = {
            data: data,
            elementId: 'elementName2'
        };
    }
    ```
4. (Optional) In the detail object, include the key-value pair `aggregateOverride: true` to override all existing data in the Custom LWC element.
    
    ```
    customAggregate() {
        const eventName = 'omniaggregate' 
        const data = {
            anyKeyName : 'myElementData'
        };
        const detail = {
            data: data,
            elementId: 'elementName2',
            aggregateOverride: true
        };
    }
    ```
5. Create a new event object that passes the omniaggregate event and an object containing these four properties:
    
    - **bubbles**: A boolean that determines if the event bubbles up to the DOM.
    - **cancelable**: A boolean that determines if the event is cancelable.
    - **composed**: A boolean that determines if the event can pass through the shadow boundary.
    - **detail**: Data passed in the event.
    
    Example:
    
    ```
    omniAggregate() {
        const eventName = 'omniaggregate' 
        const data = {
            anyKeyName : 'myElementData'
        };
        const detail = {
            data: data,
            elementId: 'elementName2'
        };
        const myEvent = new CustomEvent(eventName, {
            bubbles: true,
            cancelable: true,
            composed: true,
            detail: detail,
        });
    }
    ```
6. Call `this.dispatchEvent()` and pass in the event object as a parameter.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280336e202">
                  <p style="margin-bottom:0;">Code Example</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280336e208">
                  <p style="margin-bottom:0;">Data JSON Result Example</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Code Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d280336e202 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>// code to call
omniAggregate() {
    const eventName = 'omniaggregate' 
    const data = {
        anyKeyName : 'myElementData'
    };
    const detail = {
        data: data,
        elementId: 'elementName2'
    };
    const myEvent = new CustomEvent(eventName, {
        bubbles: true,
        cancelable: true,
        composed: true,
        detail: detail,
    });
    <strong class="uicontrol">this.dispatchEvent(myEvent);</strong>
}   </code></pre>
                </td>

                <td data-label="Data JSON Result Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d280336e208 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"CustomLWC12": {
    "elementName1": {
        "prop": "prop1"
    },
    "elementName2": {
        "anyKeyName": "myElementData"
    }
}</code></pre>
                </td>

              </tr>
            </tbody>
          </table>

What’s next: [Add a Custom Lightning Web Component to a Custom LWC Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_custom_lightning_web_component_to_a_custom_lwc_element.htm&release=264.0.0&type=5 "For the managed package runtime, add custom Lightning web components that don’t extend an Omniscript element's component by using the Custom LWC element.").