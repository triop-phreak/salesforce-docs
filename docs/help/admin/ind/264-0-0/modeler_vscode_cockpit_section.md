---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6abca68d23e5217b87c532456d345302d4897e3af4b9e3c2030b5c1e6018f246
title: CockpitSections Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b88091ededd786d6960fc4fab9165c5484cf0bdb86cc72395d4ea72eb535d120
description: Define a CockpitMap in the UI contract to add maps in CardContainer. Use the CockpitSections control to replace the primitive UIPlugins with the Framework controls. You can use the CockpitSections control as a snippet or a tag in the CardContainer control and the GoogleMapDetails element.
products:
  - Consumer Goods
release: "264"
---
# CockpitSections Control

Define a CockpitMap in the UI contract to add maps in CardContainer. Use the CockpitSections control to replace the primitive UIPlugins with the Framework controls. You can use the CockpitSections control as a snippet or a tag in the CardContainer control and the GoogleMapDetails element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The CockpitSections control supports only the CockpitSection sub element. In a single CockpitSections element, you can add up to five CockpitSection sub elements. Specify the values for the Binding target in the CockpitSection node based on the defined sectionPattern (2columns or 3columns).

- If the sectionPattern value is 2columns, the suggested values are col1row1, col2row1, col2row2, col2row3, and col2row4.
- If the sectionPattern value is 3columns, the suggested values are col1row1, col2row1, col2row2, col2row3, col2row4, and col3row1.

```
<CockpitSections name=""> 
  <CockpitSection name="" sectionPattern="2columns|3columns" showSeparator="true|false">    
    <Bindings>      
      <Binding target="" type="Phone" binding="ProcessContext|ApplicationContext" phoneType="WORK|MOBILE" alternateImage="" alternateImageFileType=".png" />   
      <Binding target="" type="Email" binding="ProcessContext|ApplicationContext" alternateImage="" alternateImageFileType=".png" />      
      <Binding target="" type="ItemIdentifier" binding="ProcessContext|ApplicationContext" />  
      <Binding target="" type="ItemSecondary" binding="ProcessContext|ApplicationContext" />   
      <Binding target="" type="ItemInfoGrey" binding="ProcessContext|ApplicationContext" />  
      <Binding target="" type="Image" binding="ProcessContext|ApplicationContext" imageType=".svg|.png" horizontalAlignment="Center|Left|Right" verticalAlignment="Center|Bottom|Top" />      
      <Binding target="" type="Blob" binding="ProcessContext|ApplicationContext" fileTypeBinding=".jpg|.png" defaultImage="" roundedEdge="true|false" defaultImageType=".png" horizontalAlignment="Center|Left|Right" verticalAlignment="Center|Bottom|Top" />   
    </Bindings>  
    <Events>  
      <PhoneButtonPressedEvent event="">     
        <Params>        
          <Param name="" value=""/>    
        </Params>       
      </PhoneButtonPressedEvent>   
      <EmailButtonPressedEvent event="">    
        <Params>     
          <Param name="" value=""/>    
        </Params>      
      </EmailButtonPressedEvent>   
    </Events> 
  </CockpitSection>
</CockpitSections>
```