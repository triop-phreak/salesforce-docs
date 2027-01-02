---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c21db6304b42470c6e11966203d757e1440cbe2c1c1e060c0cdf7c544d428294
title: Process Recording Editor
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-recorder/6.5/process-rec-editor.md
canonical_url: https://docs.mulesoft.com/rpa-recorder/6.5/process-rec-editor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9991efdbcb8c765b32ebf7c8da68c80d9296f05c676e495e6449440a9838c5c1
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.5"
latest: false
---
---
product: RPA Recorder
version: 6.5
---

# Process Recording Editor

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If you start the recorder from RPA Manager, you can view the current process BPMN and all new
recorded BPMNs by selecting them from the drop-down menu.

To open the Process Recording Editor, select a process and click **Edit, Merge and Upload
Recordings** (![Edit, Merge and Upload Recordings button](/mulesoft/current/en-us/rpa-recorder/6.5/_images/edit-process-button.png)).

![RPA Recorder Home screen](/mulesoft/current/en-us/rpa-recorder/6.5/_images/rpa-recorder-home.png)

## Process Recording Editor Panels

The Process Recording Editor consists of two main panels:

- **Automation**

  This panel provides a fully integrated BPMN modeler to edit the BPMN of the recording. The
  previously selected Recording session is automatically loaded into the modeler to start editing.

- **Documentation**

  This panel shows the recorded documentation of each activity. Select an element in the
  **Automation** panel to view its recorded documentation.

  The Documentation panel provides a fully integrated text editor. To edit the documentation of any
  activity, click **Edit**. After editing the documentation, click **Save** to apply the changes.

![Process Recording Editor Panels](/mulesoft/current/en-us/rpa-recorder/6.5/_images/recorder-editor-panels.png)

## Load BPMNs for Edit and Merge

To load additional BPMNs into the BPMN modeler:

1.  Click **Load File** (![Load File button](/mulesoft/current/en-us/rpa-recorder/6.5/_images/load-file-button.png)).

2.  Select the BPMN or BPMNs you want to add and click **Open**.

    All recordings are stored in a separate folder per process and recording date.

3.  A dialog asks if you want to merge the selected BPMN into the present BPMN in the modeler, or if
    you want to create a new BPMN with the selected one.  
    ![Merge or create new BPMN dialog box](/mulesoft/current/en-us/rpa-recorder/6.5/_images/merge-or-create-bpmn.png)

4.  To merge the selected BPMN into the existing BPMN, click **Yes** .  
    After the import, you can edit and rearrange the new BPMN via drag and drop.

## Save Edited BPMNs

To save the edited and merged BPMN locally:

1.  Click **Save** (![Save changes button](/mulesoft/current/en-us/rpa-recorder/6.5/_images/save-icon.png)).

2.  Select a directory in the **Save As** dialog and specify a file name if different from the
    auto-generated file name.

3.  Click **Save**.

## Upload BPMN to RPA Manager

After merging and editing the BPMN and documentation, click the **Upload to RPA Manager** icon
(![Upload to RPA Manager icon](/mulesoft/current/en-us/rpa-recorder/6.5/_images/upload-to-server-icon.png)) to upload the new process BMPN. A
message opens confirming that the upload is completed.

To close the Process Recording Editor and RPA Recorder, click **Close**
(![Close icon](/mulesoft/current/en-us/rpa-recorder/6.5/_images/close-icon.png)) in the top right corner.

## See Also

- [User Interface](https://docs.mulesoft.com/rpa-recorder/6.5/user-interface)
