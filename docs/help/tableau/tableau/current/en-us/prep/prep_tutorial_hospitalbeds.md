---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65835c5f7aeff5edacde0804b7fdd5393175e6eea6830a9da6258ef98dc9d087
title: Hospital Bed Use with Tableau Prep
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_tutorial_hospitalbeds.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_tutorial_hospitalbeds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43be9c39dbbea1691935c9b8607c0eff203536919e9f5d51866bb3e5cf33fedd
description: "tutorial: analyze hospital bed usage by restructuring data in Tableau Prep."
---
[Skip to main content](#main-content)

# Hospital Bed Use with Tableau Prep

Reaching capacity in a hospital is problematic but so is an overabundance of resources. It's important to understand hospital beds from the perspective of the bed as a resource. However, the data is often stored from the perspective of a patient. How can we take data that captures when patients are in beds and determine the bed usage?

**Note**: To complete the tasks in these tutorials, you need Tableau Prep and optionally Tableau Desktop installed:  
  
To install Tableau Prep and Tableau Desktop see the [Tableau Desktop and Tableau Prep Deployment guide](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_welcome.htm#). Otherwise you can download the [Tableau Prep](https://www.tableau.com/products/prep/download) free trial and Tableau Desktop Free Edition.  
  
You will also need to download three data files. It is recommended to save them in your My Tableau Prep Repository > Datasources folder.  
\- [Beds.xlsx](https://mkt.tableau.com/PrepTutorials/Beds.xlsx)  
\- [Hours.xlsx](https://mkt.tableau.com/PrepTutorials/Hours.xlsx)  
\- [Patient Beds.xlsx](https://mkt.tableau.com/PrepTutorials/Patient%20Beds.xlsx)

## The Data

For our four beds, A, B, C, and D, we track which patient was in the bed and their start and end time there. The data looks like this:

![preview of Patient Bed data set](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_patientbeddata.png)

## Preliminary Analysis

If we bring this data into Tableau Desktop, we can create a Gantt chart to show when patients are in beds.

![Gantt chart in Tableau Desktop of the Patient Bed data set](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_originaldatagantt.png)

This is a useful visual. We can see that there are only small gaps in use for beds A and B, but bed C is very under-used. Bed D's patient has no end time, but we could address that with some calculations. This gives us a visual overview of how the beds are used.

However, what if we wanted to count the hours when a bed was empty? Or compare open bed time before and after a new policy is put in place? There's no easy way to do that with the data as it's currently structured.

## Desired Data Structure

By creating some very basic data sets and combining them in Tableau Prep, we can modify this data set into a form that will allow us to perform deeper analysis and create even more useful visualizations.

Before we jump into Tableau Prep, let's step back and think about what we need to create to answer the question, "How many hours was each bed empty?"

We need to be able to look at each bed for each hour, and know whether or not there was a patient in the bed. Right now, the data is solely when a patient was in the bed; we haven't given Tableau information about the _empty_ hours.

To create that full matrix of all beds and all hours, we'll create two new data sets. One is simply a list of beds (A, B, C, D) and the other is a list of hours (1, 2, 3, …, 23, 24). By performing a cross join (joining every row in one data set with every row in the other data set) we'll wind up with every possible combination of beds and hours.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">The <b>Beds.xlsx</b> data set looks like this:</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">The <b>Hours.xlsx</b> data set looks like this:</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">And the cross joined results look like this:&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_tutorial_hb_bedsdata.png" alt="Preview of the Beds data set">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_tutorial_hb_hoursdata.png" alt="Preview of the Hours data set">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_tutorial_hb_bedhourmatrix.png" alt="Preview of the Bed-Hour matrix data">
                            </td>
                        </tr>
                    </tbody>
                </table>

Next, we'll bring in the **Patient Beds** information, labeling each bed-hour combination as having a specific patient or not. We wind up with a data set that has a row for each bed-hour, and if a patient was in the bed, their number and start and end times. Null values indicate the bed was unoccupied.

![Preview of the Bed-Hour-Patient matrix data](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_bedhourpatientmatrix.png)

With the data in this structure, we can perform analyses like this, which enables us to investigate unoccupied beds as easily as patient beds.

![Dashboard of shaped data showing bed use by hour and patient](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_shapeddatadashboard.png)

## Restructuring the Data

So how do we get there with Tableau Prep? We'll build out the flow in two parts, first building the Bed Hours matrix, then combining it with the Patient Beds data. Make sure you've downloaded all three Excel files (**Beds.xlsx**, **Hours.xlsx**, and **Patient Beds.xlsx**) to follow along.

### Bed Hour Matrix

First, we'll connect to the **Beds.xlsx** file.

1. Open Tableau Prep.
2. From the start screen, select Connect to Data.
3. On the Connections pane, select Microsoft Excel. Navigate to where you saved **Beds.xlsx** and select Open.
4. The Beds sheet should automatically be brought out to the Flow pane.

**Tip**: For more information about connecting to data, see [Connect to Data](https://help.tableau.com/current/prep/en-us/prep_connect.htm).

Next, we need to create a field we can use to do the cross join with the **Hours** data set. We'll add a calculation that is simply the value **1**.

1. In the Flow pane, select Beds and select the suggested Clean Step.
2. With the Clean step we just added, the Profile pane will come up. Select Create Calculated Field in the toolbar.
3. Name the field **Cross Join** and enter the value **1**.
4. The Data grid should update show the current state of the data.
    
    ![A table that displays the result of a cross join.](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_crossjoinresults.png "visual of the data grid with columns for Cross Join and Bed")

Now we'll repeat the process with the Hours data set.

Expand for directions

1. On the Connections pane, select the Add connection ![A button to add a data connection.](/tableau/current/en-us/prep/en-us/Img/prep_addconnection.png) button to add another data connection.
2. Choose Microsoft Excel and then select the **Hours.xlsx** file and click Open.
3. In the Flow pane, select Hours and select the suggested Clean Step to add it to the flow.
4. From the toolbar in the Profile pane, create a calculated field named **Cross Join** and enter the value **1**.
    
    ![A table that displays the result of a cross join.](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_crossjoinresults2.png "visual of the data grid with columns for Cross Join and Hour")

Both data sets now have a shared field, **Cross Join**, and can be joined.

1. Join the two cleaning steps by dragging **Clean 2** onto **Clean 1** and dropping it on the Join option.
    
    ![The flow pane showing the Join drop area when Clean 2 is dragged to Clean 1](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_clean1joinclean2.png)
2. In the Join Profile below, the join configurations should populate automatically.
    
    - Because we named both fields **Cross Join**, Tableau Prep automatically identifies them as the shared field and creates the appropriate Applied Join Clauses.
    - The default Join Type is inner, which is what we want.
    - This join will match all rows from **Beds** with all rows from **Hours**, as seen in the Data grid.
    
    ![The Join Profile pane with various elements called out to correspond to the list above](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_join1profile.png)
    
    A. Join clause
    
    B. Join type
    
    C. Data grid results

**Tip**: For more information about joins, see [Join your data](https://help.tableau.com/current/prep/en-us/prep_combine.htm#Join).

We no longer need the **Cross Join** fields, so we can remove them.

1. In the Flow pane, select **Join 1**, select the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon, and add a Clean Step.
2. Select the fields **Cross Join-1** and **Cross Join**, and select Remove Fields.
3. Double click on the **Clean 3** label and rename that step **Bed Hour Matrix**.

We now have the Bed Hour Matrix data set that contains all beds and all hours and have finished the first part of building our data set.

### Patient Bed Use

Part two is bringing in the patient bed usage. To start, we'll connect to the data.

1. On the Connections pane, select the Add connection ![A button to add a data connection.](/tableau/current/en-us/prep/en-us/Img/prep_addconnection.png) button to add another data connection.
2. Choose Microsoft Excel and then select the **Patient Beds.xlsx** file, and select Open.
3. In the Flow pane, select **Patient Beds**, then select the suggested Clean Step to add it to the flow.

Because the Bed Hour Matrix file is based on _hour_ but Patient Beds is based on _actual time_, we need to pull the hour out of the Patient Beds start and end times. Additionally, for the end time, we want to ensure that if a patent is still in the bed at the end of the day (midnight, hour 24) we indicate that the bed is occupied even though there's no end time in the data set. We'll add a calculated field in this new step.

1. In the toolbar, click Create Calculated Field.
2. Name the field **Start Hour**. For the calculation, enter `DATEPART('hour',[Start Time])`.
3. This takes the hour of the start time and pulls it out. Therefore, "1/1/18 9:35 AM" becomes simply "9".
4. Create another calculated field named **End Hour**. For the calculation, enter `IFNULL(DATEPART('hour',[End Time]), 24)`.

The `DATEPART` portion takes the hour of the end time. The `IFNULL` portion will assign an end time of 24 (midnight) to any missing end time.

Now we're ready to join patient bed usage to the **Bed Hour Matrix**. This is a bit more complex join than we did previously. An inner join would only return values present in both data sets. Because we want to make sure we keep all the bed-hour slots, regardless of whether or not a patient was in the bed, we'll need to do a left join. This will result in a lot of nulls, but that's appropriate.

We also need to match when a bed-hour slot is taken by a patient (or patients). So in addition to matching the bed the patient is in we also need to consider the time. The Bed Hour Matrix data set just has an **Hour** field, and the **Patient Beds** data set has **Start Hour** and **End Hour**. We'll use some basic logic to determine if a patient should be assigned to a given bed-hour slot: _A patient is considered in a bed if their start hour is less than or equal to (<=) the bed-hour slot AND their end hour is greater than or equal to (>=) the bed-hour slot._

Therefore, three join clauses are needed to appropriately match these two data sets together.

1. Join the **Clean 3** step with the **Bed Hour Matrix** step.
2. In the Applied Join Clauses area, the default should be **Hour** = **End Hour**. Select the join clause to change the operator from "**\=**" to "**<=**".
    
    ![FIelds with join operators.](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_joinoperator.png "visual of changing the join operator")
3. Select the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addvalueicon.png) button in the upper right corner of the Applied Join Clauses area to add another join clause. Set it to **Hour >= Start Hour**. Add a third join clause for **Bed = Hospital Bed**.
4. In the Join Type section, select the unshaded area of the graphic next to **Bed Hour Matrix** to change the join type to a **Left** join.
    
    ![The join profile pane for Join 2 showing the correct configuration](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_join2.png)

**Note**: If you drag the **Bed Hour Matrix** to **Clean 3** instead of the other way around, the desired results can be obtained by using a right join instead of a left join. The order of dragging the steps matters for the orientation of the join. The join clauses will also be in reverse order—be sure to preserve the correct logic of comparing the hours.

Our data is now joined, but we should clean up some artifacts from the join and make sure the fields are tidy. We no longer need **Start Hour** and **End Hour**. **Hospital Bed** and **Bed** are also redundant. Finally, a value of null in the **Patient** field really means the bed is unoccupied.

1. In the Flow pane, add a cleaning step so we can tidy up the joined data.
2. Ctrl+click (Command+click on Mac) to multi select the fields **End Hour**, **Start Hour**, and **Hospital Bed**, then select Remove Fields in the toolbar.
3. On the **Patient** field profile card, double click the **null** value and type **Unoccupied**.

We now have a data structure with a row for every bed-hour; if there was a patient in bed during that hour, we have the patient information as well. All that remains to do is add an output step and generate the data set itself.

1. In the Flow pane, select **Clean 4**, select the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon, and add an Output step.
2. In the Output pane, change the Output type to .csv then select Browse.
3. Enter **Bed Hour Patient Matrix** for the name and choose the desired location before selecting Accept to save.
4. Select theRun Flow button at the bottom of the pane to generate your output. Select Done in the status dialog to close the dialog.

**Tip**: For more information about outputs and running a flow, see [Save and Share Your Work](https://help.tableau.com/current/prep/en-us/prep_save_share.htm#Export).

The final flow should look like this:

![The flow pane with all steps completed](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_finalflow.png)

## Analysis in Tableau Desktop

To install Tableau Desktop before continuing with this tutorial, you can download Tableau Desktop Free Edition.

Now that we have the data set in the desired structure, we can perform deeper analysis than with the original data.

1. Open Tableau Desktop. In the Connect pane, select Text file, navigate to the **Bed Hour Patient Matrix.csv** file, and select Open.
2. On the Data source tab, the data should appear in the canvas by default. Navigate to **Sheet 1**.
3. In the Data pane, drag **Hour** above the line separating Measures and Dimensions to make it a discrete dimension.
    
    ![Drag a Measure field onto the Dimension section to convert it to a dimension.](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hospitalbeds_dimmeasure.png)
4. Drag **Bed** to the Rows shelf and **Hour** to the Columns shelf.
5. Drag **Patient** to the Color shelf.

![Basic view of shaped data in Tableau Desktop showing bed use by hour](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_desktopbasic.png)

Formatting is optional, but may help make the visual more readable.

1. Select the Color shelf and select Edit Colors.
2. In the area to the left, select **Unoccupied**. From the drop down on the right, choose the Seattle Grays color palette.
3. Select the fourth, lightest gray, and click OK.
4. Select the Color shelf again, then click the Border drop-down. Choose the second gray option at the far right.
5. In the toolbar, from the Size drop-down, change from Standard to Fit Width.
    
    ![Image of the location of the size dropdown in the toolbar](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_desktopfitwidth.png)
6. Select the Format menu and then select Borders.
7. For Row Divider, select the Pane drop-down and choose a very light gray.
8. Adjust the Level slider to the second tick mark.
9. Repeat with the Column Divider. Set the Pane color to be light gray and the Level to the second tick mark.
    
    ![A snippet showing the format pane with the correct settings for the borders](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_desktopborders.png)
10. Double click the sheet tab at the bottom and rename it **Bed Use by Hour**.

This view lets us quickly see when a given bed was occupied or open.

![A view showing the bed use by hour](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_desktopbeduse.png)

But we can go further and count the number of hours each bed was unoccupied.

1. Select the new sheet tab ![New worksheet icon.](/tableau/current/en-us/prep/en-us/Img/newsheet.png) icon at the bottom to open a clean sheet.
2. Drag **Patient** to Rows.
3. Drag **Hour** to Columns. Right click the Hour pill to open the menu. Choose Measure \> Count.
4. Drag another copy of the **Patient** field from the Data pane to the Color shelf.
5. Right click on the axis and select Edit Axis. Change the title to **Hours** and close the dialog.
6. Rename the sheet tab **Bed Hours by Patient**.

![A view showing bed hours by patient](/tableau/current/en-us/prep/en-us/Img/prep_tutorial_hb_desktoppatientbeds.png)

This view lets us identify how many unoccupied bed hours we had, something we couldn't do with the original data set. What other charts or dashboards can you create? Give it a try now that your data is in the right structure.  

## Recap and Resources

To build this data structure using Tableau Prep, we needed to perform the following actions:

1. Build a data set for each aspect we want to analyze, in this case, **Beds** and **Hours**.
2. Cross join those data sets to create a **Bed Hour Matrix** data set with every possible combination of beds and hours.
3. Join the **Bed Hour Matrix** with the **Patient Bed** data, making sure the join keeps all bed-slot hours and the join clauses appropriately match patient bed data with the bed-hour slots.

We used the following calculations to create fields we could join on. The second and third pull out the hour information from the original datetime fields.

- **Cross Join** = `1`
    - This simply assigns the value 1 to every row
- **Start Hour** = `DATEPART('hour',[Start Time])`
    - This takes the hour of the start time and pulls it out. Therefore, "1/1/18 9:35 AM" becomes simply "9".
- **End Hour** = `IFNULL(DATEPART('hour',[End Time]), 24)`
    - We could use `DATEPART('hour',[End Time])`, as we did for **Start Time**. This takes the hour of the end time and pulls it out. Therefore, "1/1/18 4:34 PM" becomes simply "4".
    - But we want to indicate that the patient bed that is still occupied (no end time) is in use, not empty. To do so, we'll assign an end time of 24 (midnight) to any missing end time using the `IFNULL` function. If the first argument `DATEPART('hour',[End Time])` is null, the calculation will return "24" instead.

**Note**: Want to check your work? Download the Tableau Prep packaged flow file ([Hospital Beds.tflx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.tflx)) and the Tableau Desktop packaged workbook file ([Hospital Beds.twbx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.twbx)).

**Resources**: Need more training? Take an [in-person training](https://www.tableau.com/learn/classroom/prep) course. Curious about the features we covered? Check out the other topics in the Tableau Prep online help. Looking for additional resources? The [Master Tableau Prep with this list of learning resources](https://www.tableau.com/about/blog/2018/7/master-tableau-prep-list-learning-resources-92064) blog post is for you.