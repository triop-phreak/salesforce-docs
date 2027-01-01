---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 403fedef05d291a095169ac370fa91280da9890e12c63b70de93abced1c385aa
title: InsTrailingDocumentService:uploadContentDocuments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_instrailingdocumentservice__uploadcontentdocuments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_instrailingdocumentservice__uploadcontentdocuments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0ffa1b286d417049e6f2e775a25eab2ce64fe92d5eeb96e56a425a81aa5338f
description: Add this service as remote properties within File and Image inputs to upload documents that satisfy requirements set up as placeholders for specific objects.
products:
  - Insurance
release: "264"
---
# InsTrailingDocumentService:uploadContentDocuments

Add this service as remote properties within File and Image inputs to upload documents that satisfy requirements set up as placeholders for specific objects.

Class: `InsTrailingDocumentService`

Method: `uploadContentDocuments`

This service is supported on the following objects:

- Quote
- Policy (asset)
- Claim
- Contract
- Case

## How It Works

1. Takes the document(s) uploaded by the user.
2. Reads the list of content Ids uploaded in the OmniScript. The OmniScript creates an input JSON that includes the filename and size of the uploaded document(s).
3. Finds the placeholder record with the same `categoryName` the user entered in the OmniScript. If the service doesn't find a placeholder record, it creates one with that `categoryName` and creates a content document link with that placeholder record.
4. Return the trailing document placeholder Ids and a list of content document link Ids created under the placeholder.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392491e132">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392491e138">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d392491e132 ">
              <p style="margin-bottom:0;">
                <code>objectId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392491e138 ">
              <p style="margin-bottom:0;">The Id of the object that the trailing documents will attach to.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d392491e132 ">
              <p style="margin-bottom:0;">
                <code>categoryName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392491e138 ">
              <p style="margin-bottom:0;">The name of the folder in the file hierarchy where this trailing file will be stored.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service gets an input JSON created by the OmniScript.

In this example, the input JSON includes the filename and file size. The name of the record array is the `vlcFileKey`, which pulls the name of the input object. The `vlcFileKey` \= `damageImages`, which is the name of the Input component in a sample OmniScript.

```
{
	"damageImages": [{
		"filename": "accidentphoto1.jpg",
		"size": 77337,
		"data": "753039b5-d626-4413-8ad3-b0a7b06855b0"
	}]
}
```

## Output JSON

The service returns Ids content document links and the trailing document placeholder (requirements for the documents). You can use these Ids to locate these documents in Vlocity.

```

{
	"result": {
		"contentDocLinkIds": [
			"06Af4000004SBL1EAO"
		],
		"trailingDocPlaceholderId": "a51f4000000XocEAAS"
	},
	"error": "OK"
}      
```

## Examples

The service is typically used for policies, claims, and other flows when a user is likely to need to upload supporting documents to a trailing document placeholder Id. To see a working example of this service, download this item into your org:

- [Property Claim - First Notice of Loss (FNOL)](https://c.na78.visual.force.com/apex/processlibraryscreen3?library=abqo0000000pasqgaw&processid=abs1n000000gpdhwa0&cardid=abpo00000008ozfga2&menuid=abto0000000gmawgas)