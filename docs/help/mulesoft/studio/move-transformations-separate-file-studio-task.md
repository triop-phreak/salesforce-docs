---
product: Studio
---

# Move Transformations to Separate Files

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

By default, the DataWeave code from a Transform Message component is expressed inline within your
Mule XML file. You can instead keep each in a separate file ( `.dwl` ) and have your XML reference
them. These files are packaged with your Mule application when built.

To export the DataWeave code to a `.dwl` file:

1.  Click the **Edit Current Target** button.

    ![Code showing a list of payment data fields, including coin, payments, and type](_images/dw-multiple-outputs-edit.png)

2.  Select the 'File' radio button.

    ![A dialog box with options for selecting a target file](_images/dataweave-externalfile2.png)

3.  Type a name for your `.dwl` file.

4.  Click OK.

A file is created under the `src/main/resources` folder in your project containing your DataWeave
code.

## See Also

- [DataWeave language](../mule-runtime/latest/dataweave)

- [Transform Message Component](transform-message-component-concept-studio)
