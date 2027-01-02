---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ac99b1d8ad73abeb234d0949c9d37ff4342401dcf0b7862b2ac3a719d2fd287
title: Use Anonymous Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/develop/apex/codebuilder-apex-anonymous.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-apex-anonymous.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2dae823813b6ad30a6830b4b99f5f6dc472625cf3e8c3dfc836cb6be924ea27
products:
  - Agentforce
---
# Use Anonymous Apex

An anonymous block is Apex code that you can compile and run without storing its metadata.

## Create an Anonymous Apex Script

**note:** In Web Console, to create an anonymous Apex, you can use the **Work with anonymous Apex** menu option on the Web Console home page.

1. Open Command Palette.
2. Type **SFDX: Open Anonymous Apex Script**.
3. A `anonymous.apex` file creates and opens.
4. Modify the sample script in the text editor with your own code.
5. Save and rename the file. By default, the file saves under the `scripts` folder.

**note:** If you don’t rename the default file, every time you use the `SFDX: Open Anonymous Apex Script` command, the same `anonymous.apex` file opens.

Here's an example of anonymous Apex code that browses through all the contacts, and changes the mailing state to `New York` from `NY`. This script also logs the first and last name of the contact whose record is updated.

```JAVA
List<Contact> contList =[SELECT FirstName, LastName, MailingState, AccountId
  FROM Contact];
for (Contact cont: contList){
    if (cont.MailingState == 'NY') {
        cont.MailingState = 'New York';
        update cont;
        System.debug('Record updated for:' + cont.FirstName + ' ' + cont.LastName);
    }
}
```

## Run an Anonymous Apex Script

1. Open your script in the text editor.
2. To run the whole script, click the **Execute and Open Log** code lens preceding the script or right-click in the text editor and select **SFDX: Execute Anonymous Apex with Currently Open Editor**. To run only a part of the code, highlight the code, right-click, and select **SFDX: Execute Anonymous Apex with Editor's Selected Text**. Alternatively, you can also run the previous commands from the command palette by using Ctrl+Shift+P (Windows or Linux) or ⇧⌘P (macOS).

   ![Run an anonymous script](https://developer.salesforce.com/docs/platform/media/shared/anon_exec_highlight2.png '{"class": "image-md image-framed"}')

You can also run these commands from the VS Code Command Palette when the script is open in the text editor.

After you run the script, the debug log opens and lists accounts and their updated ratings.

The debug logs are stored under `sfdx/tools/debug/logs` in your DX project. To open it in the Log Viewer, click a log file.

![Logs are stored as shown in the explorer view](https://developer.salesforce.com/docs/platform/media/shared/stored_log.png '{"class": "image-sm image-framed"}')

## See Also

- _Apex Developer Guide_: [Anonymous Blocks](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_anonymous_block.htm)

