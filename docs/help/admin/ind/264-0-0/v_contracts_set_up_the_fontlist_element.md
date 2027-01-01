---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3daa0aa9c2a4b7deadd7aa07929b7b7709aab303ce0d4b0040d1ad0d1dbb3b84
title: Set Up the fontList Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_the_fontlist_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_fontlist_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9717fe6efcd1566e92e429ff1f3f1cb577c0ae15fbf06448bb64e9c091a2e7f6
description: You must add a list of keys for the fontList element.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up the fontList Element

You must add a list of keys for the fontList element.

1. In the **fonts.json** file you created, add an empty element.
2. Add id as a key with the unique name of the font.
3. Add ext as a key with the font file extensions contained in the font package (Example: \*.tff).
4. Add family as a key with the name of the font family.
5. Add coverage as a key with the necessary content.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    You use the **WebFontCreator** tool that you downloaded to generate the content.
    
    - Make the executive for the tool in your terminal.
    - Navigate to the folder that contains the downloaded tool.
    - Run the following command line with the name of the font file:
        
        ```
        ./WebFontCreator --charset Roboto.ttf
        ```
    - Copy and paste the results as the key.
6. Add variants as a mapping object with the font weight, URL token, and font file name without the file extension.
    
    You can use the following font weights.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9511e104">
                  <p style="margin-bottom:0;">Font Weight</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9511e109">
                  <p style="margin-bottom:0;">Font Style</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Font Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d9511e104 ">
                  <p style="margin-bottom:0;">500</p>
                </td>
                <td data-label="Font Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d9511e109 ">
                  <p style="margin-bottom:0;">Regular</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Font Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d9511e104 ">
                  <p style="margin-bottom:0;">500I</p>
                </td>
                <td data-label="Font Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d9511e109 ">
                  <p style="margin-bottom:0;">Italic</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Font Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d9511e104 ">
                  <p style="margin-bottom:0;">700</p>
                </td>
                <td data-label="Font Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d9511e109 ">
                  <p style="margin-bottom:0;">Bold</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Font Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d9511e104 ">
                  <p style="margin-bottom:0;">700I</p>
                </td>
                <td data-label="Font Style" class="slds-cell-wrap" style="vertical-align:top;" headers="d9511e109 ">
                  <p style="margin-bottom:0;">Bold and italic</p>
                </td>
              </tr>
            </tbody>
          </table>
    
    **Example**
    
    You add the font file name without the file extension. For example, if your font file name is Roboto.ttf, you use Roboto.
    
    ```
    "variants": "500":"{{URLTOKEN}}/Roboto", 
                "500I":"{{URLTOKEN}}/Robotoitalic", 
                "700":"{{URLTOKEN}}/Robotobold", 
                "700I":"{{URLTOKEN}}/Robotobolditalic"
    ```
    
    **Example of the fontList Element with Keys**
    
    ```
    "fontList":[
    		{
    			"id":"roboto",
    			"family":"Roboto",
    			"coverage":"U+20-7F,U+A0-180,U+18F,U+192,U+1A0-1A2,U+1AF-1B1,U+1F0,U+1FA-200,U+218-21C,U+237,U+259,U+2BC,U+2C6-2C8,U+2C9,U+2D8-2DE,U+2F3,U+300-302,U+303,U+309,U+30F,U+323,U+384-38B,U+38C,U+38E-3A2,U+3A3-3CF,U+3D1-3D3,U+3D6,U+400-487,U+488-514,U+1E00-1E02,U+1E3E-1E40,U+1E80-1E86,U+1EA0-1EFA,U+1F4D,U+2000-200C,U+2010-2012,U+2013-2016,U+2017-201F,U+2020-2023,U+2025-2028,U+2030,U+2032-2034,U+2039-203B,U+203C,U+2044,U+2074,U+207F,U+20A3-20A5,U+20A6-20AD,U+20B1,U+20B9-20BB,U+20BC-20BE,U+2105,U+2113,U+2116,U+2122,U+2126,U+212E,U+215B-215F,U+2202,U+2206,U+220F,U+2211-2213,U+221A,U+221E,U+222B,U+2248,U+2260,U+2264-2266,U+25CA,U+EE01-EE03,U+F6C3,U+FB01-FB05,U+FFFC-FFFE",
    			"ext":[
    				"ttf"
    			],
    			"variants":{"500":"{{URLTOKEN}}/Roboto",
                                       "500I":"{{URLTOKEN}}/Robotoitalic", 
                                       "700":"{{URLTOKEN}}/Robotobold", 
                                       "700I":"{{URLTOKEN}}/Robotobolditalic"
    				 
            }
        ]
    ```