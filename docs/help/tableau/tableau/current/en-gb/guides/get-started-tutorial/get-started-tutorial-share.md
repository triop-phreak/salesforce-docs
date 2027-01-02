---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0db2fd3f387330ea9e462de8bae67abaf6d1cd1e0c70f2348ba02ea00fbc3f4
title: "Step 8: Share your findings with others"
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/guides/get-started-tutorial/get-started-tutorial-share.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/en-gb/get-started-tutorial-share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49ba8609e67d529eb20688c54a10f5cf01ef4876b4fe609f9d4f0bb92177a470
description: "Tutorial step 8: share your findings using Tableau Public, Cloud, or Server."
---
[Skip to main content](#main-content)

# Step 8: Share your findings

You've done a bunch of work – great work – to learn that Burlington, North Carolina needs some fine tuning. Let's share this information with your teammates.

**Before you continue**, select an option below:

- If you or your company does not use Tableau Cloud or Server, or if you want to learn about a free, alternative sharing option, jump to [Use Tableau Public](#Use_Tableau_Public).
    
    **Note:** If you use Tableau Desktop Free Edition and your company doesn’t allow publishing content to Tableau Public, you must activate Tableau Desktop with a paid licence before you can share or publish your work.
- If you or your company uses Tableau Cloud or Tableau Server, and you are familiar with what permissions are assigned to you, jump to [Use Tableau Cloud or Tableau Server](#Use_Tableau_Server).

## Use Tableau Public

Your story was a success. You're going to publish it to Tableau Public so that your team can view it online.

**Note:** When you publish to Tableau Public, as the name suggests, these views are publicly accessible. This means that you share your views as well as your underlying data with anyone with access to the internet. When sharing confidential information, consider [Tableau Server](http://www.tableau.com/en-gb/products/server) or [Tableau Cloud](http://www.tableau.com/en-gb/products/cloud-bi).

1. Select **Server** > **Tableau Public** > **Save to Tableau Public**.
2. Enter your Tableau Public credentials in the dialog box.
    
    ![The Tableau Public login screen](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_Share7.png)
    
    If you don't have a Tableau Public profile, click **Create one now for free** and follow the prompts.
3. If you see this dialog box, open the Data Source page. Then in the top-right corner, change the **Connection** type from **Live** to **Extract**.
    
    ![A Data Extract Required dialog box that says “An error occurred while attempting to save the workbook”](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_Share10.png)
    
    Learn more: Why did you have to create an extract? And what's an extract, anyway?
    
    Tableau Public does not support live data connections, which is why you must create a data extract before publishing.
    
    Data extracts are saved subsets of a data source that you can use to share a snapshot of the data in the workbook, improve performance, or take advantage of Tableau functionality that is not available in the underlying data.
    
    **More on working with extracts** in the Learning Library (in the top menu).
4. For the second (and last) time, select **Server** > **Tableau Public** > **Save to Tableau Public**.
5. When your browser opens, review your embedded story. It will look like this:
    
    ![A viz of underperforming items in the South that is uploaded to Tableau Public](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_Share8.png)
6. Click **Edit Details** to update the title of your viz, add a description, and more.
7. Click **Save**.
    
    Your story is now live on the web.
8. To share with colleagues, click **Share** at the bottom of your viz.  
    ![The Share dialog box in Tableau Public](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_Share9.png)
9. How do you want to share your story?
    1. Embed on your website: Copy the **Embed Code** and paste it in your web page HTML.
    2. Send a link: Copy the **Link** and send the link to your colleagues.
    3. Send an email using your default email client by clicking the email icon.
    4. Share on Twitter or Facebook by clicking the appropriate icon.

After you've completed these steps, [click here](#Congrats,_you_did_it!) to skip to the final section of the tutorial.

## Use Tableau Cloud or Tableau Server

Your story was a success. You're going to publish it to Tableau Server so that your team can view it online.

### Publish to Tableau Cloud or Tableau Server

1. Select **Server** > **Publish Workbook** or click Share ![The Share icon](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/Share_Icon.png) on the toolbar.
2. Click **Tableau Cloud** under **Quick Connect** to connect to Tableau Cloud, or enter the name of the Tableau Server (or IP address) that you want to connect to in the dialog box and click Connect.
    
    ![The Share via Tableau Server or Tableau Cloud dialog box](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_share1.png)
3. In the Name field, enter **Improve Profits in the South**.
4. If you want, enter a description for reference, for example “Suggestions to improve profits in the South”
5. Under **Sheets**, click **Edit**, and then clear all sheets except **Improve Profits in the South**.
    
    Learn more: Share more than just your story.
    
    If you want, you can share every sheet in your workbook with colleagues on Tableau Server. However, you may want to think about which sheets you'd like to make available to which colleagues.
    
    **Note:** Depending on your administrator, your permissions may vary.
    
    **More on Tableau Server permissions** in the Learning Library (in the top menu).
6. Click **Publish**.
    
    Tableau Server opens in your internet browser. If prompted, enter your server credentials.
    
    The Publishing Complete dialog box lets you know that your story is ready to view.
    
    ![The Publishing Complete dialog box](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_share3.png)

Great work! You've successfully published your story using Tableau Server.

### Send a link to your work

Let's share your work with your teammates so that they can interact with your story online.

1. In Tableau Server, navigate to the Improve Profits in the South story that you published. You will see a screen like this:
    
    ![The Improve Profits in the South story that is uploaded to Tableau Server](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_Share5.png)
    
    _If you had published additional sheets from your workbook, they would be listed alongside Improve Profits in the South._
2. Click **Improve Profits in the South**.
3. From the menu, select **Share**.
    
    ![The Share dialog box](/tableau/current/en-gb/guides/get-started-tutorial/en-gb/Img/gs_Share4.png)
4. How do you want to share your story?
    1. Embed on your website by copying the **Embed Code** and pasting it in your web page HTML.
    2. Send a link by copying the **Link** and sending the link to your colleagues.
    3. Send an email by using your default email client: Click the email icon.

## Congratulations, you did it!

You used Tableau Desktop to create a view of your product data, map the product sales and profitability by region, build a dashboard around your findings, tell a story to present, and share your findings on the web so that remote team members can take a look.

**You're a data rockstar.**

Well done! You successfully practiced the Tableau "Data Discovery" method:

- Ask a question

- Gather data

- Structure the data

- Explore the data

- Share insights

That's the basic workflow you'll follow when you work in Tableau, although you might find yourself doing a lot more revising in each stage than you did here. For example, it might take a few revisions to refine your initial question from something general (what's going on with sales?) to something specific (which city in the South is responsible for negative profit?).

And your revisions might take you in unexpected directions. That’s great, and that's what we hope will happen – we hope that you'll discover opportunities you didn't know existed when you first looked at your data.

If you're ready to jump in and start working with your data, then go forth and explore your data in Tableau! But if you want more information first, check out the Learning Library.

Continue to the [Learning Library](https://help.tableau.com/current/guides/get-started-tutorial/en-gb/get-started-tutorial-next.htm).