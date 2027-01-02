---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 664b9aea1e93b496c526bae64d64d40585e13c1a71a4cc64dbb95b7f2e11f8dd
title: 오프라인으로 Tableau Server 활성화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/activate_off.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/activate_off.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b473eb855d62a30357443f196bf6ac9f56533e6d2101d42ce95f94a4de1794d0
description: Activate Tableau Server on an offline computer by generating and uploading a product key request file.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 오프라인으로 Tableau Server 활성화

Tableau Server를 설치할 때 하나 이상의 제품 키를 활성화해야 하지만 Tableau 고객 포털에서 확인되는 모든 Tableau Server 라이선스를 활성화하는 것이 좋습니다. 이렇게 하여 서버를 활성화하고 사용자에게 할당할 수 있는 라이선스 수준 수를 지정합니다. ATR이 사용되는 Tableau Server에서 오프라인 활성화를 수행하는 경우 Tableau 고객 포털의 오프라인 활성화 ID를 사용하거나, 오프라인 활성화 ID 필드에 나열된 제품 키 이름을 사용해야 합니다. 올바른 키를 찾는 방법에 대한 자세한 내용은 [Tableau Server에서 오프라인으로 활성화할 올바른 키 찾기](https://help.salesforce.com/s/articleView?id=001464376&type=1) 기술 자료를 참조하십시오.

Tableau Server를 설치한 후 라이선스를 활성화해야 할 경우도 있습니다. 예를 들어 서버에 용량을 추가하거나 새 제품 키를 구한 경우입니다. 제품 키가 없는 경우 [Tableau Customer Account Center](http://myaccount.tableau.com/)에서 구할 수 있습니다.

**참고:** Tableau Server가 이미 시작된 후 제품 키를 활성화하려면 Tableau Server를 다시 시작해야 변경 사항이 적용됩니다.

대부분의 경우 설치하는 중이나 설치한 후에 Tableau Server에서 직접 TSM(Tableau 서비스 관리자) 라이선스 페이지를 사용하여 키를 활성화할 수 있지만 이렇게 할 수 없는 경우도 있습니다. 예를 들어, 컴퓨터가 인터넷에 연결되어 있지 않거나 인트라넷 외부로의 액세스를 제한하는 방화벽이 있을 수 있습니다. 이러한 경우 오프라인 활성화를 수행해야 합니다.

Tableau Server 컨테이너는 서버 ATR을 사용한 라이선스 활성화만 지원합니다. 오프라인 활성화는 지원되지 않습니다.

### 오프라인 활성화 및 LBLM(로그인 기반 라이선스 관리)

Tableau Server 버전 2023.1.0부터 서버가 ATR(Authorization to Run) 서비스를 사용하도록 구성된 경우 LBLM에 대해 오프라인 활성화가 지원됩니다. 새로 설치하는 동안에만 ATR 서비스를 사용하도록 Tableau Server를 구성할 수 있습니다. 기존 서버 설치를 업그레이드하는 고객은 Tableau Server 버전 2023.1.0 이상의 새 인스턴스를 설치하고 기존 설치의 백업을 새 인스턴스로 복원해야 합니다.

이 프로세스에 대한 자세한 내용은 [블루/그린 접근 방식을 사용하여 Tableau Server 업그레이드](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-blue-green.htm)를 참조하십시오.

ATR 서비스에 대한 자세한 내용은 [ATR(Authorization to Run) 서비스를 사용하여 Tableau Server 활성화](https://help.tableau.com/current/server-linux/ko-kr/atr_service.htm)를 참조하십시오.

### 오프라인 활성화 및 USL(업데이트 가능한 구독 라이선스)

업데이트 가능한 구독 라이선스를 오프라인으로 활성화하려면 특별한 단계가 필요합니다. 자세한 내용은 [오프라인 또는 연결이 끊긴 환경에서 USL 활성화](https://help.tableau.com/current/server-linux/ko-kr/license_usl.htm#USLActivatingOffline)를 참조하십시오.

오프라인 활성화가 필요한 두 가지 경우가 있습니다.

- 설치 중 오프라인 활성화 - Tableau Server를 설치하는 도중에 오프라인 활성화를 완료합니다.
- 설치 후 라이선스 오프라인 활성화 - 서버를 설치하여 실행한 후 오프라인 활성화를 완료합니다.

## 오프라인 활성화 개요

Tableau Server의 오프라인 활성화는 활성화 방법, 즉 ATR(Authorization to Run) 서비스 사용 여부에 따라 달라집니다.

**참고**: ATR을 사용하고 Tableau Server의 USL 라이선스를 활성화하는 경우 제품 **키 이름** 또는 **오프라인 활성화 ID** 중 하나를 사용할 수 있습니다. 키 이름을 사용하는 것이 좋습니다. 오프라인 활성화 ID를 확인할 필요가 없기 때문입니다.

ATR을 사용하지 _않는_ 오프라인 활성화에는 여러 단계가 포함됩니다.

1. 오프라인 활성화 요청 파일을 생성합니다.
2. 오프라인 활성화 요청 파일을 인터넷에 연결된 컴퓨터에 복사합니다.
3. [Tableau 활성화 웹 사이트](https://www.tableau.com/ko-kr/support/activation)에 오프라인 활성화 요청 파일을 업로드합니다.
4. 웹 사이트에서 결과 오프라인 활성화 응답 파일을 다운로드합니다. 이 파일을 사용하여 Tableau Server를 활성화합니다.

### 오프라인 활성화 파일 이름 변경

Tableau Server 버전 2023.1부터 Tableau 라이선스 시스템은 2가지 기초 라이선스 기술을 지원합니다. 관리 관점에서 두 시스템의 유일한 구성 차이는 오프라인 활성화를 위해 생성되고 사용되는 파일의 유형입니다. 라이선스 기술은 Tableau Server의 초기 설치 중에 결정되며 설치 후 변경할 수 없습니다.  
  
레거시(여전히 지원됨) 버전의 라이선스 기술을 FlexNet이라고 합니다. 최신 버전의 기술을 ATR이라고 합니다. 자세한 내용은 [ATR(Authorization to Run) 서비스를 사용하여 Tableau Server 활성화](https://help.tableau.com/current/server-linux/ko-kr/atr_service.htm)를 참조하십시오. 다음 표에는 각 기술의 파일 명명법이 설명되어 있습니다. 일반 참조도 표에 포함되어 있습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th>일반 파일 이름</th><th>서버 ATR 파일 이름</th><th>FlexNet 파일 이름</th></tr><tr><td>OfflineActivationRequest</td><td>OfflineActivationRequestFile_yyyyMMdd.hhmmss.json</td><td>TableauOfflineActivationRequest.tlq</td></tr><tr><td>OfflineActivationResponse</td><td>OfflineActivationLicensingAtrs.zip</td><td>activation.tlf</td></tr></tbody></table>

**참고:** 이 설명서는 여러 버전의 Tableau Server를 지원하므로 이 항목의 나머지 부분에서는 일반 파일 이름 참조(OfflineActivationRequest 및 OfflineActivationResponse)를 사용합니다. 이후 단계에서 생성되는 파일 유형에 따라 Tableau Server 설치에 사용되는 라이선스 기술을 식별할 수 있습니다.

TSM 라이선스 페이지에서 제품 키를 활성화하려고 할 때 온라인 활성화를 사용할 수 없다는 메시지가 표시된 대화 상자가 나타나면 키를 오프라인으로 활성화할 수 있습니다. 오프라인 활성화 프로세스는 각 제품 키별로 한 번씩 완료해야 합니다.

1. 오프라인으로 라이선스 활성화를 클릭합니다.
    
    ![온라인 활성화를 사용할 수 없다는 내용과 문제 해결 방법을 제공하는 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/server_setup_offline_activate02.png)
2. 제품 키에 대한 오프라인 활성화 요청 파일(OfflineActivationRequest)을 만듭니다.
    
    Tableau 활성화 웹 사이트에 업로드할 OfflineActivationRequest 파일을 만듭니다. 양식에 제품 키가 미리 채워져 있지 않다면 키를 입력하고 오프라인 파일 만들기를 클릭하여 로컬 컴퓨터에서 OfflineActivationRequest 파일을 생성합니다.
    
    ![오프라인 파일을 만들어 업로드하고 제출하는 방법입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/server_setup_offline_activate04.png)
    
    OfflineActivationRequest 파일을 인터넷에 연결된 컴퓨터에 복사합니다. 이 파일을 Tableau 활성화 웹 사이트에 업로드하여 활성화 응답 파일을 생성해야 합니다.
3. OfflineActivationRequest 파일을 업로드하고 제출합니다.
    
    OfflineActivationRequest 파일을 Tableau 활성화 웹 사이트에 업로드하고 제출합니다. 이렇게 하면 활성화 응답 파일(OfflineActivationResponse)이 자동으로 생성되며, 이 파일을 다운로드하여 Tableau Server 컴퓨터에 다시 복사할 수 있습니다.
    
    1. OfflineActivationRequest 파일 복사본이 저장되어 있는 컴퓨터에서 브라우저를 열고 [http://www.tableau.com/ko-kr/support/activation](http://www.tableau.com/ko-kr/support/activation)으로 이동하여 Tableau 지원 활성화 페이지를 엽니다.
    2. 오프라인 활성화 페이지에서 파일 선택을 클릭하고 OfflineActivationRequest 파일을 선택합니다.
    3. 활성화 파일 업로드를 클릭하여 Tableau 활성화 웹 사이트에 파일을 제출합니다.
    4. `here` 링크를 클릭하여 OfflineActivationResponse 파일을 컴퓨터에 다운로드합니다.
        
        ![오프라인 활성화 성공 메시지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/server_setup_offline_activate08.png)
    5. OfflineActivationResponse 파일을 Tableau Server가 설치되어 있는 컴퓨터에 복사합니다.
4. OfflineActivationResponse 파일을 업로드합니다.
    
    컴퓨터에서 활성화 파일 업로드를 클릭하여 OfflineActivationResponse 파일을 Tableau Server에 업로드합니다. 작업을 마치면 제품 키 활성화 단추를 사용할 수 있습니다.
    
    ![활성화 파일을 업로드하는 방법을 안내하는 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/server_setup_offline_activate09.png)
5. 제품 키 활성화를 클릭하여 오프라인 활성화를 완료합니다.
6. (Tableau Server를 처음 설치하는 경우 이 단계를 건너뜁니다.) 
    
    Tableau Server를 다시 시작하여 라이선스 변경 내용을 적용합니다.

### 1단계. Tableau 서비스 관리자에 로그인

계속하기 전에 TSM(Tableau 서비스 관리자)에 로그인해야 합니다. TSM에 로그인하려면 다음 명령을 실행합니다.

`[tsm login](https://help.tableau.com/current/server-linux/ko-kr/cli_login.htm) -u <username>`

#### 로그인할 수 없는 경우

나머지 설치를 구성하는 데 사용하는 계정은 초기화 중에 만든 `tsmadmin` 그룹의 멤버여야 합니다. `tsmadmin` 그룹의 사용자 계정을 보려면 다음 명령을 실행합니다.

`grep tsmadmin /etc/group`

사용자 계정이 그룹에 없는 경우 다음 명령을 실행하여 `tsmadmin` 그룹에 사용자를 추가합니다.

`sudo usermod -G tsmadmin -a <username>`

사용자를 `tsmadmin` 그룹에 추가한 후 `tsm login` 명령을 실행합니다.

### 2단계. 오프라인 활성화 요청 파일 생성

1. 초기 노드에서 터미널 세션을 엽니다.
2. 다음 명령을 입력하여 오프라인 활성화 파일을 얻습니다. 
    
    `tsm licenses get-offline-activation-file -k <product-key> -o <target-directory>`
    
    [Tableau 고객 포털](http://customer.tableau.com)에서 제품 키를 가져올 수 있습니다. 대상 디렉터리가 이미 있어야 합니다. 오프라인 활성화에 사용할 키를 확인하는 방법에 대한 자세한 내용은 [Tableau Server에서 오프라인으로 활성화할 올바른 키 찾기](https://help.salesforce.com/s/articleView?id=001464376&type=1) 기술 자료를 참조하십시오.
    
    **참고**: ATR을 사용하고 Tableau Server의 USL 라이선스를 활성화하는 경우 제품 **키 이름** 또는 **오프라인 활성화 ID** 중 하나를 사용할 수 있습니다. 키 이름을 사용하는 것이 좋습니다. 오프라인 활성화 ID를 확인할 필요가 없기 때문입니다.
3. 대상 디렉터리에 있는 오프라인 활성화 파일(OfflineActivationRequest)을 인터넷에 액세스할 수 있는 컴퓨터에 복사합니다.

### 3단계. 오프라인 활성화 요청을 Tableau 활성화 웹 사이트에 업로드

1. 인터넷에 액세스할 수 있는 컴퓨터에서 Tableau [제품 활성화](http://www.tableau.com/ko-kr/support/drivers/activation) 페이지로 이동합니다.
2. 지침에 따라 OfflineActivationRequest 파일을 업로드합니다.
    
    그러면 활성화 응답 파일(OfflineActivationResponse)이 만들어집니다.
3. Tableau 활성화 웹 사이트에서 OfflineActivationResponse 파일을 다운로드합니다.

### 4단계. 라이선스 초기화 또는 활성화

1. OfflineActivationResponse 파일을 Tableau Server 컴퓨터에서 액세스할 수 있는 위치에 복사합니다.
2. 다음 명령을 실행합니다. 
    
    tsm licenses activate -f <path-and-activation-file> 
    
    **참고:** ATR을 사용하여 Tableau Server를 활성화하는 경우 `<path-and-activation-file>`은 패키지된 OfflineActivationResponse `.zip` 파일을 가리켜야 합니다. 이 명령을 실행하기 전에 OfflineActivationResponse 파일의 압축을 풀지 마십시오.
3. (Tableau Server를 처음 설치하는 경우 이 단계를 건너뜁니다.) 
    
    Tableau Server를 다시 시작하여 라이선스 변경 내용을 적용합니다. 
    
    tsm restart
4. (선택 사항) 모든 라이선스가 활성화되었는지 확인하려면 다음 명령을 실행하면 됩니다.
    
    tsm licenses list
    
    위의 단계를 완료하면 성공 메시지가 표시됩니다.
    
    Activation successful.
    
    Tableau Server가 활성화되었습니다. 도움이 필요한 경우 [Tableau 기술 지원 부서](http://www.tableau.com/ko-kr/support/request)에 문의하십시오.