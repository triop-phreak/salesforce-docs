---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e6accc6405dcc5a3b83bca5be2ebedc2e35ea1954c3506ce8907badea56258f
title: Bulk Localization of Page Designer Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_localize_bulk_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0a11eaf03e402f97b7b4b3a94713a1b930c2f486ce640a18cfd71f21fb2dec5
description: Export the localizable elements of many B2C Commerce Page Designer pages at once, and import the translated content when it's ready. You configure this process with two custom jobs in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Bulk Localization of Page Designer Pages

Export the localizable elements of many B2C Commerce Page Designer pages at once, and import the translated content when it's ready. You configure this process with two custom jobs in Business Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

## How Bulk Localization Works

Bulk localization lets you export the localizable elements of many Page Designer pages at once, send them to your localization team, and import the translated content. You configure the process with custom jobs in Business Manager: one job exports the elements, and a second job imports the localized elements. Use bulk localization when you have many pages to translate and don't want to localize each page one at a time. To localize a single page, see [Manage Localization for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_localized_page.htm&release=264.0.0&type=5 "When you add a page in B2C Commerce Page Designer, create it in your base language, typically your default locale. Page Designer then adds a variation for each locale in the fallback hierarchy defined in Business Manager. Use the page variations to localize components for each locale as needed.").

To start, create a custom job step called FindPages that provides a list of page IDs to export. For more information about creating custom job steps, see [Creating Custom Job Steps](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-custom-job-steps.html).

Before you export elements for localization, define which pages you want to localize. You can define pages in several ways, such as by manually creating a file that contains the page IDs in JSON string format. The simplest method is to assign pages to a dedicated content folder in Business Manager, as described in [Export Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_exp.htm&release=264.0.0&type=5 "To speed up the localization process, export the localizable elements of one or more B2C Commerce Page Designer pages with custom jobs.").

When you export, the job uses the locale that you set in the export configuration. If you don't set a locale, the job uses your default locale. Before you import localized elements, verify the location and existence of the files that you're importing. For the export and import procedures, see [Export Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_exp.htm&release=264.0.0&type=5 "To speed up the localization process, export the localizable elements of one or more B2C Commerce Page Designer pages with custom jobs.") and [Import Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_imp.htm&release=264.0.0&type=5 "To speed up the localization process, import the localized elements of one or more B2C Commerce Page Designer pages with custom jobs.").

## Code Samples for the FindPages Job Step

These code samples define the FindPages custom job step.

`FindPages.js`

```
/**
* Sample logic for finding Page Designer pages for bulk translation
*
* @module cartridge/scripts/jobsteps/FindPages
*/

'use strict';

/**
* Find the pages main function
*
* @param {object}  parameters Job step parameters
* 
* @param {boolean} parameters.IsDisabled Mark the step as disabled - skips step execution and returns an OK status
* @param {string}  parameters.TranslationContentFolder The content folder for pages for translation
* @param {string}  parameters.OutputPageIDsFile File with list of IDs of pages found for translation, relative to the 'Impex/src' folder
* @param {boolean} parameters.OutputUnassignmentFile File with unassignments for the Page Designer pages from the translation folder, relative to the 'Impex/src' folder, not created if omitted
* @param {string}  parameters.NoDataFoundStatus No Data for translation found exit code
* 
* @param {dw.job.JobStepExecution} stepExecution Represents an execution of a step that belongs to a job
* 
*/
function DoFindPages(parameters, stepExecution) {
	var 
		Status = require("dw/system/Status"), 
		ContentMgr = require("dw/content/ContentMgr"),
		File = require("dw/io/File"),
		FileWriter = require("dw/io/FileWriter");
	
	var folder, foundContent, content, contentFolder, impexsrc, pageidsFile, pageidsWriter, unassign, unassignFile, unassignWriter;
	
	if (parameters.IsDisabled) {
	    return new Status(Status.OK, "SKIPPED", "The job step " + stepExecution.stepID + " was skipped");
	}
	
	folder = ContentMgr.getFolder(parameters.TranslationContentFolder); // get contents of translation folder
	foundContent = (folder != null) && (folder.content.length > 0);
	if (foundContent) {
		foundContent = false;
		impexsrc = new File('IMPEX/src');
		pageidsFile = new File(impexsrc, parameters.OutputPageIDsFile);
		pageidsWriter = new FileWriter(pageidsFile, "UTF-8");
		unassign = !!parameters.OutputUnassignmentFile;
		if (unassign) {
			unassignFile = new File(impexsrc, parameters.OutputUnassignmentFile);
			unassignWriter = new FileWriter(unassignFile, "UTF-8");
			unassignWriter.writeLine('<?xml version="1.0" encoding="UTF-8"?>');
			unassignWriter.writeLine('<library xmlns="http://www.demandware.com/xml/impex/library/2006-10-31" library-id="' + ContentMgr.siteLibrary.ID +'">');
		}
		for (var i=0; i<folder.content.length; i++) { // loop through the folder content
			content = folder.content[i];
			if (content.page) {
				foundContent = true;
				pageidsWriter.writeLine(content.ID); // write page ID to the result pages list file
				if (unassign) {
					unassignWriter.writeLine('  <content content-id="' + content.ID + '">'); // write content xml for unassigning the page from the translation folder
					unassignWriter.writeLine('    <folder-links>');

					for (var j=0; j<content.folders.length; j++) {
						contentFolder = content.folders[j];
						unassignWriter.write('      ');    
						if (contentFolder.ID == folder.ID) { // as it is not possible to just delete a folder assignment, all folders a listed without the translation one
							unassignWriter.write('<!-- ');   // an XML comment is used to not include the translation folder, but it is also possible to omit it in the content xml
				        }
						if (contentFolder.ID == content.classificationFolder.ID) {
							unassignWriter.write('<classification-link folder-id="'+contentFolder.ID+'"/>')
						} else {
							unassignWriter.write('<folder-link folder-id="'+contentFolder.ID+'"/>')
						}
						if (contentFolder.ID == folder.ID) {
							unassignWriter.write(' -->');
				        }
						unassignWriter.writeLine('');
					}
					unassignWriter.writeLine('    </folder-links>');
					unassignWriter.writeLine('  </content>');
				}
			}
		}
		pageidsWriter.flush();
		pageidsWriter.close();
		if (unassign) {
			unassignWriter.writeLine('</library>');
			unassignWriter.flush();
			unassignWriter.close();
		}
	}
	if (!foundContent) {
		return new Status(Status[parameters.NoDataFoundStatus], "NO_DATA_FOUND", "No pages were found for translation in folder " + parameters.TranslationContentFolder)
	}
}


/* Exports of the modules */
/**
* @see {@link module:cartridge/scripts/jobsteps/FindPages~DoFindPages} 
*/
exports.DoFindPages = DoFindPages;
```

## Code Sample for the FindPages steptypes.json File

This code sample defines the FindPages custom job step type.

`steptypes.json`

```
{
	"step-types": {
		"script-module-step": [{
			"@type-id": "custom.PageDesignerTranslate.FindPages",
			"@supports-site-context": "true",
			"@supports-organization-context": "false",
			"module": "bc_page_designer_translate/cartridge/scripts/jobsteps/FindPages.js",
			"description": "Find Page Designer Pages for translation",
			"function": "DoFindPages",
			"parameters": {
				"parameter": [{
						"@name": "IsDisabled",
						"description": "Mark the step as disabled - skips step execution and returns an OK status",
						"@type": "boolean",
						"@required": false,
						"@trim": true
					},
					{
						"@name": "TranslationContentFolder",
						"description": "The content folder for pages for translation",
						"@type": "string",
						"@required": "true",
						"@trim": "true",
						"default-value": "for_translation"
					},
					{
						"@name": "OutputPageIDsFile",
						"description": "File with list of IDs of pages found for translation, relative to the 'Impex/src' folder",
						"@type": "string",
						"@required": "true",
						"@trim": "true",
						"default-value": "library/page_ids.txt"
					},
					{
						"@name": "OutputUnassignmentFile",
						"description": "File with unassignments for the Page Designer pages from the translation folder, relative to the 'Impex/src' folder, not created if omitted",
						"@type": "string",
						"@required": "false",
						"@trim": "true"
					},
					{
						"@name": "NoDataFoundStatus",
						"@type": "string",
						"@required": true,
						"@trim": true,
						"enum-values": {
							"value": [
								"OK",
								"ERROR"
							]
						},
						"default-value": "OK",
						"description": "No Data for translation found exit code"
					}

				]
			},
			"status-codes": {
				"status": [{
						"@code": "ERROR",
						"description": "Used when an error occurred."
					},
					{
						"@code": "OK",
						"description": "Used when execution was successful."
					},
					{
						"@code": "NO_DATA_FOUND",
						"description": "Used when no page designer pages could be found in the source folder."
					},
					{
						"@code": "SKIPPED",
						"description": "Used when step is marked as disabled."
					}
				]
			}
		}]
	}
}
```

#### See Also

- [Localize Content in Page Designer (Video)](https://salesforce.vidyard.com/watch/rUNxBuzePGa1cN2n6T385B)
- [Export Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_exp.htm&release=264.0.0&type=5 "To speed up the localization process, export the localizable elements of one or more B2C Commerce Page Designer pages with custom jobs.")
- [Import Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_imp.htm&release=264.0.0&type=5 "To speed up the localization process, import the localized elements of one or more B2C Commerce Page Designer pages with custom jobs.")
- [Manage Localization for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_localized_page.htm&release=264.0.0&type=5 "When you add a page in B2C Commerce Page Designer, create it in your base language, typically your default locale. Page Designer then adds a variation for each locale in the fallback hierarchy defined in Business Manager. Use the page variations to localize components for each locale as needed.")