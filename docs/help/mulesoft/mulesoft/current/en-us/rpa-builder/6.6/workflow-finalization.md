---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ca79cf296b22eed0682a380426590d5ae922bf9d40a4bf13d9628279d9868ec2
title: Workflow Finalization
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/workflow-finalization.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/workflow-finalization
source_site: docs.mulesoft.com
content_type: documentation
content_hash: df709fbdec463ad65c02515a2ea0d1641e097ce7bddc0d1c0d142d94b562d90d
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Workflow Finalization

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Similar to the Workflow Initialization element, there is also the Workflow Finalization Action Block
that is placed at the end of each Workflow with the default settings. It is used to end a Workflow
in a controlled manner. This means that you can define different behavior depending on whether a
Workflow has failed or has run successfully. This is important, for example, if the higher-order
process is to continue to run despite a failed Workflow. You can add any Action Steps in the
Workflow Finalization Action Block. The Transaction and Exit Workflow Action Steps and the
Measurement Points are exceptions.

![The Workflow Finalization window](/mulesoft/current/en-us/rpa-builder/6.6/_images/workflow-finalization.png)

- **Workflow run succeeded**

  If a Workflow runs successfully up to the Workflow Finalization block, the Workflow run succeeded
  section is automatically triggered. First, the system attempts to execute all the Action Steps
  that are located here. If an error occurs (for example an Image Search fails), execution is
  terminated. How the process continues depends on which settings you have selected in the Workflow
  Finalization Wizard for the particular error.

- **Workflow run failed**

  This section is executed if the previous Workflow has failed at a prior point. You can deal with
  the error in the Workflow run failed section, and define the further behavior of the higher-order
  Business Process in the Workflow Finalization Wizard.

- **Common finalization handling**

  The Common finalization handling section is executed at the end of the Workflow Finalization block
  with each execution, irrespective of whether an error has occurred or not in the Workflow or
  within the block. Execution of the section does not affect the error state; the state that applied
  at the time the section was entered is kept.

## Wizard

![The Workflow Finalization Wizard window](/mulesoft/current/en-us/rpa-builder/6.6/_images/workflow-finalization-wizard.png)

The cases that can possibly occur and the ways they are dealt with, defined by the settings in the
Wizard, are as follows:

- **Workflow run succeded**

  The Workflow execution succeeds but an Action Step within the section fails.

  For this scenario, you can define the following behaviors in the Wizard:

  - **Keep success state**

    The error is ignored and the success Workflow state is kept, and the Business Process continues
    to run.

  - **Proceed with Business Process execution**

    The Workflow’s error state is kept and also documented but the higher-order Business Process
    continues to run.

  - **Terminate Business Process execution**

    The Workflow’s error state is kept and the Workflow is also ended with Failed state. Execution
    of the higher-order Business Process is terminated.

- **Workflow run failed**

  The Workflow execution fails and it is dealt with in the Workflow run failed section.

  The state of the Workflow is not changed in this scenario, regardless of the options configured in
  the Wizard. If a Workflow has failed, it cannot subsequently be set to Succeeded. If the Action
  Steps within the **Workflow run failed** section fail, this does not affect the settings
  concerning the further execution of the Business Process made in the wizard.

  For this scenario, you can define the following behaviors in the Wizard:

  - **Ignore error, proceed with Business Process execution**

    The error is recognized and documented as an error but the higher-order Business Process
    continues to run.

  - **Keep error, terminate Business Process execution**

    The Workflow’s error state is kept and the Workflow is also ended with Failed state. Execution
    of the higher-order Business Process is terminated.

- **Action Step failed in the Common finalization handling section**

  In this case, the Action Steps within the section are worked through but do not affect the
  Workflow’s state. If the Workflow has failed, the Failed state is kept. If the Workflow was
  successful, the Succeeded state is kept. The behavior can be described as _neutral_.

  If the Workflow is ended via a user exit, such as the Exit Workflow Action Step, only the Common
  finalization handling section is run through.

  The advantage of the **Proceed with Business Process** mode is that it enables you to deal with
  the error states of a Workflow at Business Process level. For example, if you define a
  `LastActivityError` activity parameter and give it a value, irrespective of what has happened, a
  suitable error handling process can be modeled via a gateway at Business Process level.

## See Also

- [Workflow Elements in Detail](https://docs.mulesoft.com/rpa-builder/6.6/workflow-elements-in-detail)

- [Workflow Initialization](https://docs.mulesoft.com/rpa-builder/6.6/workflow-initialization)
