---
product: RPA Recorder
version: 6.6
is-latest-version: true
---

# Process Recording Editor

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If you start the recorder from RPA Manager, you can view the current process BPMN and all new
recorded BPMNs by selecting them from the drop-down menu.

To open the Process Recording Editor, select a process and click **Edit, Merge and Upload
Recordings** (![Edit, Merge and Upload Recordings button](_images/edit-process-button.png)).

![RPA Recorder Home screen](_images/rpa-recorder-home.png)

## Process Recording Editor Panels

The Process Recording Editor consists of two main panels:

- **Automation**

  This panel provides a fully integrated BPMN modeler to edit the BPMN of the recording. The
  previously selected Recording session is automatically loaded into the modeler to start editing.

- **Documentation**

  This panel shows the recorded documentation of each activity. Select an element in the
  **Automation** panel to view its recorded documentation and show the **Edit** option.

  The Documentation panel provides a fully integrated text editor. To edit the documentation of any
  activity, click **Edit**. After editing the documentation, click **Done** to apply the changes.

![Process Recording Editor Panels](_images/recorder-editor-panels.png)

## Load BPMNs for Edit and Merge

To load additional BPMNs into the BPMN modeler:

1.  Click **Load File** (![Load File button](_images/load-file-button.png)).

2.  Select the BPMN or BPMNs you want to add and click **Open**.

    All recordings are stored in a separate folder per process and recording date.

3.  A dialog asks if you want to merge the selected BPMN into the present BPMN in the modeler, or if
    you want to create a new BPMN with the selected one.  
    ![Merge or create new BPMN dialog box](_images/merge-or-create-bpmn.png)

4.  To merge the selected BPMN into the existing BPMN, click **Yes** .  
    After the import, you can edit and rearrange the new BPMN via drag and drop.

## Save Edited BPMNs

To save the edited and merged BPMN locally:

1.  Click **Save** (![Save changes button](_images/save-icon.png)).

2.  Select a directory in the **Save As** dialog and specify a file name if different from the
    auto-generated file name.

3.  Click **Save**.

## Upload BPMN to RPA Manager

After merging and editing the BPMN and documentation, click the **Upload to RPA Manager** icon
(![Upload to RPA Manager icon](_images/upload-to-server-icon.png)) to upload the new process BMPN. A
message opens confirming that the upload is completed.

To close the Process Recording Editor and RPA Recorder, click **Close**
(![Close icon](_images/close-icon.png)).

## See Also

- [User Interface](user-interface)
