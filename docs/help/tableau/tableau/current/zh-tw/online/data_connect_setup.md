---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2225f21bdf93e27c3891eb2b96dbb80faf350b1e1a1ec77b0167af08ccf656c4
title: 部署 Data Connect
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/data_connect_setup.md
canonical_url: https://help.tableau.com/current/online/zh-tw/data_connect_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b87601e697e6e0458a8866745b62746189cdbfb4728269c84d8ab63c6080af5
description: Deploy Data Connect by setting up a cluster, building a base image, and mapping domains.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 部署 Data Connect

自 2025 年 9 月起，Tableau Data Connect 不再可用於新部署。我們建議現有客戶將其 Data Connect 部署移轉到[私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-tw/data_fresh_sync_section.htm)。Data Connect 將在未來淘汰。

在組織中部署 Data Connect 之前，請先驗證是否已滿足先決條件：

- 負責部署 Data Connect 的個人或團隊應具有 Linux 作業系統、shell 指令碼、Docker 和 Kubernetes 方面的經驗。
- 最低硬體要求如 [規劃 Data Connect 部署](https://help.tableau.com/current/online/zh-tw/data_connect_get_started.htm)中所述。
- 網路規格和資料庫存取如 [規劃 Data Connect 部署](https://help.tableau.com/current/online/zh-tw/data_connect_get_started.htm)中所述。

## 步驟 1：設定叢集

![](/tableau/current/zh-tw/online/zh-tw/Img/data_connect_setup_569x543.png)

驗證以下連線與存取：

- Data Connect 基礎結構、叢集和容器需要對編排提供者服務（上圖中的#2）和 Tableau Cloud（僅限出站，#5）進行網路存取。
- Data Connect 基礎結構、叢集、容器和代理程式需要透過網路存取您的資料庫 (#6)。

參看[網路規格](https://help.tableau.com/current/online/zh-tw/data_connect_get_started.htm#Networki)。

### 部署與設定

在組織中要執行 Kubernetes 叢集的每台電腦中執行此程序。

1. 驗證您的從屬磁碟區是否未格式化。在 Linux 節點上執行以下命令：
    
    `lsblk -f`
    
    下圖顯示了叢集節點上的額外磁碟區 `nvme1n1` 未格式化且 `FSTYPE` 為空白的範例：
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/data_connect_kub.png)
2. 在 Data Connect 索引標簽上的「集區」下，按一下「新增集區」。在「新增集區」視窗中，輸入集區名稱，然後按一下「建立」。
3. 在 Data Connect 索引標簽上的「叢集和節點」下，按一下「新增叢集」。在「新增叢集」視窗中，輸入叢集名稱，然後按一下「建立」。
4. 在剛剛建立的叢集上，按一下「動作」欄，然後按一下「新增節點」。在「新增節點」視窗中，按一下「下載檔案」。
    
    _Cluster.tar_ 檔案將下載到 Downloads 資料夾。該檔案包含您將在節點上執行的啟動程序指令碼。
5. 將 cluster.tar 檔案複製到您的電腦上。以下範例示範了如何複製 tar 檔案、擷取檔案、將指令碼變更為可執行檔案，然後執行指令碼。該範例在 AWS 內容中進行示範。變更您的環境的檔案路徑。
    
    以 root 或 sudo 使用者身分執行以下命令，將 `<key-name>` 和 `<IP-address`\> 取代為您的值：
    
    `> scp -i <key-name>.pem /Downloads/cluster.tar ec2-user@ip-<IP-address>.us-west-2compute.internal:~/`
    
    `> ssh -i <key-name>.pem ex2-user@ip-<IP-address>.us-west-2compute.internal`
    
    `> tar -xvf cluster.tar`
    
    `> chmod +x onboard_node.sh preflight_check.sh`
    
    `> ./onboard_node.sh`
    
    **附註**：Ubuntu 預設不安裝 bzip2。要安裝它，請執行 `apt install bzip2 -y`。
    
    成功執行指令碼後，會在終端視窗中看到 `Successfully performed all operations`，且 Tableau 團隊將開始佈建流程。
    
    若遇到錯誤，請驗證部署是否符合 [規劃 Data Connect 部署](https://help.tableau.com/current/online/zh-tw/data_connect_get_started.htm)中所述的最低硬體要求和網路規格。
6. 在站台的 Data Connect 索引標簽上，找到在步驟 2 中建立的集區。在「動作」欄下，按一下「指派叢集」，然後選取在步驟 3 中建立的叢集。
7. 按一下叢集上的 V 形 (⌄) 可查看主機名稱和可用動作。若未顯示此資訊，可能需要重新載入頁面。確認主機名稱是目標節點後，按一下「接受節點」，然後按一下「確認」。
    
    叢集節點將轉換為「佈建」狀態。佈建節點可能需要一個小時或更長時間。
8. 節點上的狀態變更為「可用」時，瀏覽至向其指派叢集的集區並按一下動作按鈕 (...)，然後按一下「重新整理權杖」。驗證您正在重新整理正確集區的權杖，然後按一下「確認」。
9. 等待權杖重新整理完成。完成後，集區狀態會設定為「可用」。瀏覽回叢集並按一下 V 形 (⌄)，以摺疊叢集名稱區段。按一下叢集的動作按鈕 (...)，然後按一下取得容器登錄資訊。
    
    - 若您在嘗試此步驟時收到錯誤，則表示登錄尚未部署，且佈建流程可能仍在完成中。請等待幾分鐘，然後再試一次。
    - 顯示登錄資訊（伺服器名稱、使用者名稱和密碼）時，請複製該資訊以進行下一步。

## 步驟 2：建立基礎映像並發佈

在此步驟中，您將使用所需的驅動程式建立基礎映像，然後將映像發佈到 Docker 容器登錄。開始之前：

- 請驗證您是否擁有上一個步驟中的 Docker 容器登錄資訊。
- 每個集區都可以有自己唯一的基礎映像和驅動程式集。
- 如果要使用 TDC 檔案連線，則需在您的基礎映像中包含此檔案。系統使用者， `tableau`，必須具有對此檔案的讀取權限。有關如何建立和儲存此檔案的詳細資訊，請參閱 Tableau Desktop 說明主題 [自訂與調整連線](https://help.tableau.com/current/pro/desktop/zh-tw/connect_customize.htm)。

**重要提示**，基礎映像會根據不同的驅動程式和平台而有所不同。以下範例旨在說明建構基礎映像的過程。必須使建構過程適應特定環境。

### 建置容器

以下程序會展示建置容器的範例。可能需要安裝套件管理器工具或其他特定於部署的工具。請注意，建置的 docker 映像必須來自 Red Hat，因為 Tableau Bridge 安裝程式為 Red Hat 安裝程式（\*.rpm 檔案）。

1. 登入 Data Connect 叢集中的任意節點。將 cluster.tar 檔案複製到您的電腦上。以下範例示範了如何複製 tar 檔案、擷取檔案、將指令碼變更為可執行檔案，然後執行指令碼。該範例在 AWS 內容中進行示範。變更您的環境的檔案路徑。
    
    以 root 或 sudo 使用者身分執行以下命令，將 <key-name> 和 <IP-address> 取代為您的值：
    
    scp -i <key-name>.pem /Downloads/cluster.tar ec2-user@ip-<IP-address>.us-west-2compute.internal:~/
    ssh -i <key-name>.pem ec2-user@ip-<IP-address>.us-west-2compute.internal
    tar -xvf clustertar.tar
    chmod +x onboard\_node.sh preflight\_check.sh
    ./onboard\_node.sh
2. 依需求安裝 Docker 及支援工具：
    
    #RedHat
    sudo dnf install -y container-tools podman-docker
    #Ubuntu
    sudo apt-get update -y
    sudo apt-get install -y docker.io
3. 建立 Dockerfile：
    
    touch Dockerfile
4. 更新 Dockerfile，以包含支援連線的驅動程式。此 Dockerfile 中指定的命令會在基礎映像的建置期間執行。例如：
    
    \# example base 
    FROM registry.access.redhat.com/ubi8
    RUN yum -y update
    WORKDIR /
    # Go to https://tableau.com/support/drivers
    # Follow the instructions to install your drivers for linux
    CMD \["/bin/bash"\]
    
    驅動程式檔案的目標目錄會有所不同。有關更多詳細資訊，請參閱 [Tableau 驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)。
    
    **附註**：Data Connect 支援具有 Linux 驅動程式且標示為「_可透過 Bridge 與 Tableau Cloud 搭配使用_」的 Exchange 連接器。有關詳細資訊，請參閱 [Tableau Exchange 連接器](https://exchange.tableau.com/zh-tw/connectors)。
    
    公共 JDBC 驅動程式的 Dockerfile 行範例，使用 curl 命令下載驅動程式：
    
    RUN mkdir -p /opt/tableau/tableau\_driver/jdbc
    RUN curl --location --output /opt/tableau/tableau\_driver/jdbc/<file> <URL>
    				
    
    非公共 JDBC 驅動程式的 Dockerfile 行範例，使用 copy 命令：
    
    RUN mkdir -p /opt/tableau/tableau\_driver/jdbc
    COPY  <file> /opt/tableau/tableau\_driver/jdbc
    
    taco 驅動程式的 Dockerfile 行範例，使用 copy 命令：
    
    RUN mkdir -p /home/tableau/Documents/My\_Tableau\_Bridge\_Repository/Connectors
    COPY  <file> /home/tableau/Documents/My\_Tableau\_Bridge\_Repository/Connectors
5. 仍登入 Kubernetes 叢集節點時，請使用集區 ID 的值設定變數 POOL\_ID。若要顯示集區 ID 值，請開啟 Data Connect 索引標籤，並按一下集區名稱。
    
    - 將複製的登錄值設定為對應的值。
        
        REGISTRY\_HOSTNAME=registry\_host\_name\_you\_copied
        REGISTRY\_USERNAME=registry\_user\_name\_you\_copied
        REGISTRY\_PASSWORD=registry\_password\_you\_copied
    - 設定集區 ID 值：
        
        POOL\_ID=<pool\_id\_value>
6. 建立將用作基礎映像的容器。
    
    docker build -f <path\_to\_dockerfile> -t $REGISTRY\_HOSTNAME/bridge-base:$POOL\_ID .
7. 登入現有的 Kubernetes 節點，並將映像推送到本機容器登錄。
    
    docker login --username $REGISTRY\_USERNAME $REGISTRY\_HOSTNAME
    docker push $REGISTRY\_HOSTNAME/bridge-base:$POOL\_ID
8. 在正在設定的集區下，按一下動作按鈕 (...)，然後按一下重新整理基礎映像。此動作會使用基礎映像啟動部署，可能需要 10 分鐘。
    
    **附註**：每當建立並重新整理新的基礎映像時，都會建立一個新的部署。用於先前基礎映像的 Bridge 代理程式會作為未指派的資產持續存在。請勿刪除未指派的 Bridge 代理程式。

## 步驟 3：將網域對應到集區

在允許清單中指定的網域名稱是用於資料來源連線的伺服器名稱。

1. 在 Data Connect 索引標簽上的集區和私人網路允許清單區段下，選取您已指派的集區，然後按一下「動作」欄中的新增網域。
2. 在「網域」文字方塊中，使用[允許清單登錄規則](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm)中所述的資訊輸入網域的 URI。指定的網域 URI 的範圍僅限於正在設定的集區。
3. 在網域權限下，確認已選取「允許」選項按鈕。
4. 完成後，請按一下「儲存」。

### 連線失敗疑難排解

必須設定網路基礎結構，以便資料連線可以到達想要連線的所有必要資料來源。若要驗證 Data Connect 是否可以存取資料來源，請從將執行 Data Connect 的節點執行下列 curl 命令：

$ curl -v $DB\_HOSTNAME:$DB\_PORT

如果已成功設定連線，您應該會看到一組回應。這裡顯示一些範例：

- `Host $DB_HOSTNAME:$DB_PORT was resolved`：確認 DNS 伺服器成功解析主機名稱。
- `Connected to $DB_HOSTNAME`：確認節點有網路連線。
- `Empty reply from server. Closing connection`：這是預期的，因為 curl 不是資料庫用戶端。
- `Could not resolve host: $DB_HOSTNAME`：DNS 解析有問題。
- `Trying $DB_IP_ADDRESS:$DB_PORT`：當此訊息後出現當機結果時，表示有網路問題。

如果使用第三方作為資料連線基礎結構，請確保網路邏輯不會被第三方中斷。

## （可選）步驟 4：跨站台共用叢集

預設情況下，Data Connect 叢集及其對應的節點僅供最初建立它們的站台使用。但 Data Connect 叢集可以在 Tableau Cloud Manager 租用戶內的所有站台之間共用。共用叢集可讓租用戶內不同站台上的查詢使用相同的節點基礎結構。

為確保跨站台的資料隱私權，共用叢集的任何資料都不可供租用戶上的任何其他站台使用。

**附註**：共用叢集是一項永久性作業。若要取消共用叢集，必須移除並重新安裝叢集。

叢集僅在建立它們的原始站台上成功接受後才能共用。

若要共用 Data Connect 叢集：

- 瀏覽至想要共用的叢集，按一下動作省略號 (...)，然後按一下共用。

共用叢集後，租用戶內其他站台上的站台管理員將能夠將該叢集與他們在其站台中建立的任何集區一起使用。

## （可選）步驟 5：以叢集接收者身分在共用叢集上建立集區

以接收者身分在共用叢集上建立集區之前，請先驗證以下內容：

- 共用叢集與站台使用的資料庫具有網路連線
- 站台中的資料庫所需的所有資料庫驅動程式都必須安裝在叢集上

要以叢集接收者身分開始使用共用叢集，需要與叢集擁有者進行通訊，以將集區的基礎映像新增至叢集：

1. 在 Data Connect 索引標簽上的「集區」下，按一下「新增集區」。
2. 在「新增集區」視窗中，輸入集區名稱，然後按一下「建立」。
3. 在新集區中，按一下「指派叢集」，選取共用叢集，按一下動作省略號 (...)，然後按一下「重新整理權杖」。
4. 驗證您正在重新整理正確集區的權杖，然後按一下「確認」。
5. 集區狀態設定為可用時，複製集區的 Pool\_ID。若要顯示 Pool\_ID 值，請按一下集區名稱。
6. 為站台新增基礎映像。請參閱上面的[步驟 2：建立基礎映像並發佈](#build-base)。
    
    具有叢集存取權的管理員將需要使用 `Pool_ID` 值建立一個新容器，作為新增基礎映像的一部分。還需要最初建立叢集的站台上的登錄值，這些值可以由叢集擁有者提供。
7. 將基礎映像發佈到本機容器登錄後，瀏覽至共用站台上的集區，然後按一下「重新整理基礎映像」。
8. 要完成設定，請參閱上面的[步驟 3：將網域對應到集區](#map-pool)。

## 從現有叢集中新增節點

1. 瀏覽到叢集並按一下新增節點。
2. 請遵循上述程序中的步驟 4、5、7、8、9，[步驟 1：設定叢集](#setup-cluster)。省略步驟 6，因為您不需要指派叢集。
3. 重新整理權杖步驟完成後，請前往與叢集關聯的集區，然後按一下重新整理基礎映像。

**附註**：建立並重新整理新的基礎映像時，會建立一個新的部署。用於先前基礎映像的 Bridge 用戶端會作為未指派的資產持續存在。請勿刪除未指派的 Bridge 用戶端。

## 從現有叢集中移除節點

從叢集中移除節點後，Tableau Cloud 將無法再存取 Bridge 用戶端。刪除節點時在 Data Connect 上執行的任何作業都會失敗。但是，不會有任何其他作業被路由到這些 Bridge 用戶端。

若要移除節點，請瀏覽至叢集，按一下動作省略號 (...)，然後選取刪除。

## 更新現有集區的基礎映像

若您決定使用新的資料庫或更新 Data Connect 叢集將使用的驅動程式，則可以變更現有的基礎映像，以適應這些變更。為此，請按照[步驟 2：建立基礎映像並發佈](#build-base)中所述，使用變更來更新容器檔案。更新容器檔案後，按一下**重新整理基礎鏡像**。部署新的基礎映像最多可能需要 15 分鐘。在新的基礎映像成功部署之前，將使用您先前的基礎映像。

## 資料庫連線疑難排解

首先驗證網域是否遵守允許清單登錄規則。請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm)。

接下來，確認已設定網路基礎結構，以便 Data Connect 可以存取您想要連線的所有必要資料來源。若要驗證 Data Connect 是否可以存取資料來源，請從將執行 Data Connect 的節點執行下列 curl 命令：

$ curl -v $DB\_HOSTNAME:$DB\_PORT

如果已成功設定連線，您應該會看到一組回應。這裡顯示一些範例：

- `Host $DB_HOSTNAME:$DB_PORT was resolved`：確認 DNS 伺服器成功解析主機名稱。
- `Connected to $DB_HOSTNAME`：確認節點有網路連線。
- `Empty reply from server. Closing connection`：預期回應，因為 curl 不是資料庫用戶端。
- `Could not resolve host: $DB_HOSTNAME`：DNS 解析有問題。
- `Trying $DB_IP_ADDRESS:$DB_PORT`：此訊息後出現暫懸結果時，表示有網路問題。

如果使用第三方作為資料連線基礎結構，請確保網路邏輯不會被第三方中斷。