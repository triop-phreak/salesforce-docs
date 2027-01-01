---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ef7d94243c476442e6750b670fbb14cfd0eece4c3e849f6b9102c7875ebf56c
title: Create Games and Add Rewards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_games_definition_reward.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_games_definition_reward.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d21f4286b5dbe867e7b76d31ab55207f61c42c3a2b913ba6baa4f8811a7c40b
description: Program managers can create games such as spin the wheel and scratchcard, and decide the rewards that customers receive after they play the games.
products:
  - Loyalty Management
release: "264"
---
# Create Games and Add Rewards

Program managers can create games such as spin the wheel and scratchcard, and decide the rewards that customers receive after they play the games.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11524e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e72 ">To create games:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e72 ">
              <p>Loyalty Management</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit access on Game Definition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e72 ">To create game rewards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e72 ">
              <p>Loyalty Management</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit access on Game Reward</p>
            </td>

          </tr>
        </tbody>
      </table>

A loyalty program can offer these types of games to its customers and loyalty program members:

  
| Game Type | Customer Experience | How the Game Is Designed In Salesforce |
| --- | --- | --- |
| Spin The Wheel | Customers can spin a virtual wheel and the wheel segment where the pointer stops shows the reward that the player receives. | A game definition record represents the game. Game reward records represent the rewards offered by each segment of the wheel. You can add only one reward for each wheel segment. |
| Scratchcard | Customers can scratch a virtual card and the card reveals the reward that the player receives. | A game definition record represents the game. Each reward that the scratchcard offers is represented as game reward records. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip

Select the reward type in the game reward record as No Reward for instances where a wheel segment or a scratchcard outcome doesn’t offer a reward to participants.

## Create a Game

Here's how you can map your business requirements to key game definition fields when you create a game definition record:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e182">Business Requirement</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e185">Game Definition Configuration</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e188">Purpose</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e191">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e182 ">Ensure that only select customers can play the game and the game isn’t available to
                all customers.</td>

              <td data-label="Game Definition Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e185 ">In the game definition record, select Game Assignment Required.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e188 ">
                <p>The Game Assignment Required checkbox ensures that only the customers who are
                  assigned the game are eligible to play the game.</p>
                <p style="margin-bottom:0;">Use this option if you want to offer the
                  game to customers after they complete a specific eligible activity.</p>
              </td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e191 ">
                <ul>
                  <li>A game that’s assigned to customers when they become a loyalty program member.</li>

                  <li>A game that’s assigned to loyalty program members when they reach the Gold tier.</li>

                  <li>A game that’s assigned to loyalty program members when they shop for US$50 or
                    above.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e182 ">Ensure that all customers can play the game.</td>

              <td data-label="Game Definition Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e185 ">In the game definition record, don’t select Game Assignment Required.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e188 ">Use this option to offer the game to all customers without placing an eligible
                criteria for the game.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e191 ">A game that’s available for all customers in the Game Zone on the mobile app.</td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e182 ">Ensure that customers are assigned the game during a specific period.</td>

              <td data-label="Game Definition Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e185 ">In the game definition record, select the start date and the end date.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e188 ">
                <p>The start and end dates decide the period during which a game can be assigned to
                  customers.</p>
                <p style="margin-bottom:0;">To design an evergreen game that can be assigned to customers at any time,
                  select a start date but not an end date.</p>
              </td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e191 ">A game that’s assigned to customers between Black Friday and Cyber Monday.</td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e182 ">Ensure that customers complete the game within a specific amount of time after they
                start the game.</td>

              <td data-label="Game Definition Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e185 ">In the game definition record, in the Timeout Duration field, enter the number of
                seconds within which customers must complete the game.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e188 ">The timeout duration decides the number of seconds after a customer starts the game
                after which their game session times out.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e191 ">A game that customers must complete within 120 seconds of starting the game.</td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e182 ">Ensure that customers are eligible to play the game for a fixed duration after
                they’re assigned the game.</td>

              <td data-label="Game Definition Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e185 ">In the game definition record, use the Expiration Period Unit and Expiration Period
                fields to define the period for which customers are eligible to play a game after the game
                is assigned to them.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e188 ">The expiration period ensures that the games that customers don’t play before the end
                of the expiration period automatically expire. After a game expires, customers can't play
                it.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e191 ">
                <ul>
                  <li>A game that customers must play within three weeks after it’s assigned.</li>

                  <li>A game that expires four months after it’s assigned to customers.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e182 ">Ensure that the game can be assigned and played by customers.</td>

              <td data-label="Game Definition Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e185 ">In the game definition record, select the status as Active and ensure that the game
                start date is set to the date from which customers can play the game.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e188 ">The Status and the Start Date fields ensure that games aren’t available for customers
                to play before the brand is ready to offer the game to customers.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e191 ">A game that only goes live for customers to play on March 15.</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Game Definitions**.
2. Click **New**.
3. Define the game and save your changes.

After you create a game, add its rewards. You can add a game’s rewards on the Game Rewards tab in a game definition record.

## Add Game Rewards

Here's how you can map your business requirements to key game reward fields when you create a game reward record:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e383">Business Requirement</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e386">Game Reward Configuration</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e389">Purpose</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e392">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e383 ">Offer customers vouchers as game reward.</td>

              <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e386 ">In the game reward record, select Voucher from the Reward Type field and select
                Voucher Definition from the Reward Definition field.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e389 ">You can set up a process to issue the voucher to the player who wins the
                reward.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e392 ">The reward offers customers the Free Cheesecake voucher.</td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e383 ">Offer loyalty program members points as game reward.</td>

              <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e386 ">In the game reward record, select Loyalty Points from the Reward Type field and
                select the loyalty program currency for which you want to credit points from the Reward
                Definition field.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e389 ">You can set up a process to credit points to the player who wins the reward.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e392 ">The reward offers loyalty program members 100 points.</td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e383 ">Offer customers a reward that’s unique to your brand.</td>

              <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e386 ">In the game reward record, select Custom Reward from the Reward Type field.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e389 ">You can set up a process to provide the custom reward to the player who wins the
                reward.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e392 ">
                <p>The reward offers customers a gift card.</p>
                <p style="margin-bottom:0;">To issue custom rewards like gift cards,
                  set up an integration with the external system where you manage custom
                  rewards.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e383 ">Offer customers a fixed number of points.</td>

              <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e386 ">In the Reward Value field of the game reward record, enter the number of
                points.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e389 ">The reward can offer the player a fixed number of points.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e392 ">The reward offers customers 150 points.</td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e383 ">Add an image and color for each segment in the virtual wheel of a Spin The Wheel
                game.</td>

              <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e386 ">In the game reward record, specify the image’s location in Image URL and the color
                code in Color.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e389 ">The reward has your brand’s custom branding in the virtual wheel segment.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e392 ">The Free Cheesecake segment in the wheel segment has an image of a
                cheesecake.</td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e383 ">Add the probability of customers winning a reward when they play the game.</td>

              <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e386 ">In the game reward record, enter the win probability value in Win
                Probability.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e389 ">
                <p style="margin-bottom:0;">Win probability is a weighted value that determines the relative chance of
                  winning a reward. To calculate actual win odds, divide a reward's win
                  probability by the sum of all win probabilities in the game. These values do not
                  need to add up to 100.</p>
              </td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e392 "> For example, if two rewards have values of 10 and 30, their actual win odds
                are 25% and 75%.</td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e383 ">Ensure that each reward is only rewarded until the reward is available in the reward
                inventory.</td>

              <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e386 ">In the game reward record, in Maximum Reward Count, enter the number of times the
                reward can be offered to players.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e389 ">
                <p>The reward is awarded to members a fixed number of times.</p>
                <p style="margin-bottom:0;">After the reward reaches
                  its limit, the reward is no longer offered to customers.</p>
              </td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e392 ">The reward can be provided to the first 500 winner.</td>

            </tr>
            <tr class="">
              <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e383 ">Add one reward that doesn’t offer customers anything.</td>

              <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e386 ">In the game reward record, from Reward Type, select No Reward.</td>

              <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e389 ">The reward supports use cases where you don’t want to offer customers a reward for
                playing the game.</td>

              <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e392 ">A segment in the wheel or a reward option in the scratchcard shows Better Luck Next
                Time.</td>

            </tr>
          </tbody>
        </table>

1. Open the game definition for which you want to add rewards.
2. Click **Related**.
3. On the Game Rewards tab, click **New**.
4. From Game Definition, select the game that you want to offer the reward for.
5. Define the game reward and save your changes.

![Spin the Wheel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Spin the Wheel

Cloud Kicks wants to enhance customer engagement in their promotion by incorporating the spin the wheel game. The spin the wheel game offers customers three rewards and the fourth segment of the wheel doesn’t offer customers any reward. Each reward can only be provided to customers a limited number of times. The company wants to run the game during the last two weeks of the year and it’s only available for customers to play after the game is assigned to them. After the game is assigned, customers have to play the game within five days. Here’s how the game is modeled:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e593">Game Definition</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e596">Game Definition Configuration</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e599">Game Reward</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e602">Game Reward Configuration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Game Definition" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d11524e593 ">Spin the wheel and get a shot at winning loyalty points or a
                    voucher.</td>

                  <td data-label="Game Definition Configuration" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d11524e596 ">
                    <ul>
                      <li>Game Type—Spin The Wheel</li>

                      <li>Game Assignment Required—Selected</li>

                      <li>Start Date—December 15</li>

                      <li>End Date—December 31</li>

                      <li>Expiration Period Unit—Days</li>

                      <li>Expiration Period—5</li>

                    </ul>
                  </td>

                  <td data-label="Game Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e599 ">Get 20 Points</td>

                  <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e602 ">
                    <ul>
                      <li>Reward Type—Loyalty Points</li>

                      <li>Reward Definition—Regular Points</li>

                      <li>Reward Value—20</li>

                      <li>Win Probability—3</li>

                      <li>Maximum Reward Count—100</li>

                      <li>Color—#90d0fe (Blue)</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Game Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e599 ">Get 50 Points</td>

                  <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e602 ">
                    <ul>
                      <li>Reward Type—Loyalty Points</li>

                      <li>Reward Definition—Regular Points</li>

                      <li>Reward Value—50</li>

                      <li>Win Probability—2</li>

                      <li>Maximum Reward Count—50</li>

                      <li>Color—#ff784f (Orange)</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Game Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e599 ">Get a $25 Voucher</td>

                  <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e602 ">
                    <ul>
                      <li>Reward Type—Voucher</li>

                      <li>Reward Definition—Get $25 Off on Your Next Purchase</li>

                      <li>Win Probability—1</li>

                      <li>Maximum Reward Count—25</li>

                      <li>Color—#41b658 (Green)</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Game Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e599 ">Better Luck Next Time!</td>

                  <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e602 ">
                    <ul>
                      <li>Reward Type—No Reward</li>

                      <li>Win Probability—4</li>

                      <li>Color—#c9c9c9 (Grey)</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>

Cloud Kicks wants to offer a surprise scratchcard to new customers who sign up with the brand for the first time. A scratchcard game offers customers two rewards and another reward that doesn’t offer customers anything. The company want to give out rewards to 100 new customers. The game is always available for customers to play and doesn’t have to be assigned to them. Each of the game’s rewards can be offered to customers up to 5,000 times. Here’s how the game is modeled:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e774">Game Definition</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e777">Game Definition Configuration</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e780">Game Reward</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11524e783">Game Reward Configuration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Game Definition" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d11524e774 ">Scratch a card and get a shot at winning loyalty points or a
                    voucher.</td>

                  <td data-label="Game Definition Configuration" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d11524e777 ">
                    <ul>
                      <li>Game Type—Scratchcard</li>

                      <li>Game Assignment Required—Deselected</li>

                      <li>Start Date—January 1</li>

                    </ul>
                  </td>

                  <td data-label="Game Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e780 ">Get 100 Points</td>

                  <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e783 ">
                    <ul>
                      <li>Reward Type—Loyalty Points</li>

                      <li>Reward Definition—Regular Points</li>

                      <li>Reward Value—100</li>

                      <li>Win Probability—25</li>

                      <li>Maximum Reward Count—75</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Game Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e780 ">Get a $5 Voucher</td>

                  <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e783 ">
                    <ul>
                      <li>Reward Type—Voucher</li>

                      <li>Reward Definition—Get $5 Off on Your Next Purchase</li>

                      <li>Win Probability—50</li>

                      <li>Maximum Reward Count—25</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Game Reward" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e780 ">Better Luck Next Time!</td>

                  <td data-label="Game Reward Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d11524e783 ">
                    <ul>
                      <li>Reward Type—No Reward</li>

                      <li>Win Probability—25</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>

Work with your admin to integrate the Eligible Games and Game Rewards business APIs with the sites or apps where you want your members to play the game.