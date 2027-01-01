---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0b60d6ee248e3ccce1f86525589c755477eab7a63c75ffdaf9cf12ed12c3f4b
title: Create an External File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlayout_create_externalfile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlayout_create_externalfile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4258485aba2269a9702a1df6bdf6b6e6a7c9ae7a73da995f3aec1d93ac9acf19
description: Create a zip of the base-64 encoded string format of the custom font and its license. Append the base-64 encoded string format of the zip file in an external file in VS Code based Modeler.
products:
  - Consumer Goods
release: "264"
---
# Create an External File

Create a zip of the base-64 encoded string format of the custom font and its license. Append the base-64 encoded string format of the zip file in an external file in VS Code based Modeler.

### Required Editions

- Download the desired font-style data file (for example, .ttf) and its corresponding license file to a local drive.
- Convert the font style data to a base-64 encoded string format. For example, to convert NotoSerifKorean-Regular.ttf to a base-64 encoded string, run this command in your VS Code based Modeler: `sf modeler workspace utils base64encode --input ./NotoSerifKorean-Regular.ttf > ./NotoSerifKorean-Regular.txt`

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39242e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39242e77 ">To create an external file:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39242e77 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. To create a Printfont.js file, in a text editor, copy the code snippet for the preferred font type configuration from the [Sample Code for PrintFont.js](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlayout_sample_printfont_js_code.htm&type=5&language=en_US) section and save it as a JavaScript file.
2. In the Printfont.js file, add the base-64 encoded string of the font type data. In this example, PrintFont.js uses a single font type configuration.
    
    ```
    "use strict";
    //define required font types
    const regularFont = "#base64-encoded regular PrintFont data#"
    
    //build object using font types and return
    return{
     "Regular": regularFont,
     "Italic": regularFont,
     "Bold": regularFont,
     "BoldItalic": regularFont
     } ;
    ```
3. Save your changes.
4. Create a zip archive of the Printfont.js and License.txt files.
5. Convert the zip file to a base-64 encoded string format in a text file by using this command in your VS Code based Modeler: `sf modeler workspace utils base64encode --input ./MyPrintFont_Korean.zip > ./MyPrintFont_Korean.txt`
6. Create an external file contract for the custom font by using the template $workspace/contractSnippets/ExternalFiles/#Name#.externalfile.xml in your VS Code based Modeler. For example, MyPrintFont\_Korean.externalfile.xml.
7. Add the base-64 encoded string from MyPrintFont\_Korean.txt to the CDATA block in the content element of the ExternalFile contract.
    
    Here’s the code snippet template. followed by a sample ExternalFile configuration.
    
    ```
    <ExternalFile name="#Name#" npmName="#NpmName#" displayName="#Your Description#" version="#Version#" availableForUI="true">
        <Content>
            <!-- CDATA Block with base-64 string of the lib -->
            <![CDATA[#Base64String#]]>
        </Content>
    </ExternalFile>
    ```
    
    ```
    <ExternalFile name="MyPrintFont_Korean" npmName="MyPrintFont_Korean" displayName="MyPrintFont - Korean" version="1.0.0" availableForUI="true">
        <Content>
             <![CDATA[SampleStringARqSPRr7™/9zsDvZ5n₴28tS$CAnPqdREPtTj5aLYBTyA/gL42CUGL7A0KfGoy4f{yDP16xqH3[mXWCTLwExgLgyakSeR=9udCqc1VUBQADVx212nV4CMABBBAAAEFAAAAFBLAQIAxQAAAAIAIt6xFj34hn3vQCAAIERAAALABgAACAKMAAADI/UBAAAA]]>
        </Content>
    </ExternalFile>
    ```
8. Save your changes.
9. Copy the custom font external file contract to $workspace/src/ExternalFiles in your VS Code based Modeler.
10. Build the contracts by using this command: `sf modeler workspace build`.