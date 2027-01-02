---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 18534724f1669af2252a71277dc2a5cd3cca56d6f9a4c40a34bb36fe11567199
title: Copy File
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-file-operations-copy-file.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-file-operations-copy-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a3909e6c6eb34f4ee0ab2a9375b4dba635d65c65026a3b8e02b50b9832f381ce
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Copy File

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This action step copies a file from one directory to another. If the file to be copied if not
available or the copied file is already located in the destination folder, an error message will
interrupt the _Workflow_.

## Properties

**File Operation Settings:**

- **Create directory if it does not exist** If this option is enabled, Copy File creates either the
  specified relative directory or the whole specified path, if this does not already exist.

- **Destination directory** Enter the path to the target directory where the copied file is to be
  saved here. You can specify an absolute or relative path. If a relative path is used, then the
  path relates to the _Base Path_ variable.

- **Directory path** This is where you enter the path to the directory where the file to be copied
  from. You can specify an absolute or relative path. If a relative path is used, then the path
  relates to the _Base Path_ variable.

- **File Name** The name of the file to copy.

  This field does not support placeholders. For further information, see
  [Path / file name / invalid characters](https://docs.mulesoft.com/rpa-builder/latest/toolbox-file-operations#invalid-characters).

- **New File Name** Enter a new name for the file that is to be inserted. This option will only be
  reported if the option **Use different file name** has been selected.

- **Overwrite existing file** This option enables you to overwrite an existing file with the same
  name in the destination folder.

- **Use different file name** Selecting this option means that the copied file will be saved under a
  new name in the destination directory. Enter the new name in the **New File Name** field.

## Inbound Variables

- **Directory path** This is where you enter the path to the directory where the file to be copied
  from. You can specify an absolute or relative path. If a relative path is used, then the path
  relates to the _Base Path_ variable.

- **File Name** Enter the name of the file that is to be copied here.

- **Destination directory** Enter the path to the target directory where the copied file is to be
  saved here. You can specify an absolute or relative path. If a relative path is used, then the
  path relates to the _Base Path_ variable.

## Outbound Variables

**IsCopied** The _Copy File.IsCopied_ variable indicates whether the file could be copied or not
(True/False).

**Destination directory** The _Copy File.Destination directory_ variable provides the path to the
destination directory.

**New File Name** The _Copy File.New file Name_ variable provides the copied file’s new name.

**File name** The_Copy File.File Name_ variable provides the name of the copied file.

**Directory path** The _Copy File.Directory Path_ variable provides the path to the source
directory.

## Wizard

- **Directory path** Specify the path to the file that is to be copied here. You can create an
  absolute path or a path relative to the _Base Path_. The initial value is %STWS\_BASEPATH%. You
  can also insert variables from the _Workflow_ in order to construct the path. To do so, click on
  the pin and select one of the available variables.

- **File name** Enter the name of the file that is to be copied here. You can also insert a variable
  from the Workflow as the _File Name_. To do so, click on the pin and select one of the available
  variables.

- **Destination directory** Specify the destination path for the file that is to be copied. You can
  create an absolute path or a path relative to the _Base Path_. The initial value is
  %STWS\_BASEPATH%. You can also insert variables from the _Workflow_ in order to construct the
  path. To do so, click on the pin and select one of the available variables.

- **New file name** This field will only be shown if you have enabled the option **Use different
  file name for copy**. The wizard uses the file name of the source file and adds _copy at the end.
  You can also specify the new name for the copied file yourself. You can also insert a variable
  from the Workflow as the \_New file name_. To do so, click on the pin and select one of the
  available variables.

- **Overwrite existing file** If this option has not been enabled, an error message will interrupt
  the _Workflow_ if there is already a file with the same name in the destination directory. If this
  option has been enabled and the file already exists, the copied file will replace it and no
  acknowledgment will be given.
