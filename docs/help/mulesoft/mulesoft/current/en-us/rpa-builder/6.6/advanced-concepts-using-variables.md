---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f4770574e46a4c0ff5c347e3a4a22c937941851d68cfdfaa73ad648412b4c744
title: Using Variables
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/advanced-concepts-using-variables.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/advanced-concepts-using-variables
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4bd9b2d84207ada20fa321127e8b07eb86a9dd4896e15cc88e4faaf9246e434f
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

# Using Variables

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Variables are powerful tools that allow you to save and use values throughout your Workflow. You can
predefine variables (the _Login Data_ in your _Workflow_ for example) or create variables at runtime
(by using _Read Clipboard_ for example) and then use these variables within other _Action Steps_.
Think of a variable as a placeholder for any text/numeric constant, or value. When creating the
_Workflow_, you can create variables and use them as placeholders. During execution, these variables
will be resolved to the value you gave them or that you want to assign to during execution. For
example, if _Read Clipboard_ is used, then the clipboard content at that point during execution will
be transferred to a variable and any _Action Step_ referencing that variable will then use the value
transferred.

## Pin Variables

Pin variables are used by creating a mapping between one set of _Action Step_ properties and another
_Action Step_ variable. If this option is available, a little pin will be shown on the _Action Step_
that can be mapped to:

![Example Pin](/mulesoft/current/en-us/rpa-builder/6.6/_images/advanced-concepts-using-variables-pin-variables-image1.png)

In the example above, _Read Clipboard_ provides a variable which can then be subsequently used by
_Ping_. This is indicated by the pin icon on the right-hand side of the _Ping_ element. Click on the
pin to open the _Edit Variable Mappings_ wizard:

![Edit Variable Mappings wizard](/mulesoft/current/en-us/rpa-builder/6.6/_images/advanced-concepts-using-variables-pin-variables-image2.png)

Here you can see a list of all _Ping_ properties that can be mapped to. Each property has an
adjacent drop-down box containing all variables which can be mapped to the associated property. To
map a variable, simply select it from the drop-down box. The variables which can be allocated may
change depending on the position of the _Action Step_. A variable can only be allocated to the
property "Suffix" within a configured _File Controlled Loop_. Other variables are limited to one
_Transaction_. This limitation can be overcome using the _Variable_ _Action Step_. When you close
the wizard, you will see that there is now an active mapping, indicated by a black pin:

![Example black pin](/mulesoft/current/en-us/rpa-builder/6.6/_images/advanced-concepts-using-variables-pin-variables-image3.png)

You can also view a list of all other _Action Steps_ that a particular _Action Step_ has taken
variables from.

To do this, open the context menu for the _Action Step_ of interest by right-clicking on the
_Workbench_, then select the entry _Mapped to Action Step_. The list will be displayed as a
sub-menu.

![List Mapped to Action Step](/mulesoft/current/en-us/rpa-builder/6.6/_images/advanced-concepts-using-variables-pin-variables-image4.png)

Clicking on an element in this sub-menu will take you directly to the corresponding _Action Step._
