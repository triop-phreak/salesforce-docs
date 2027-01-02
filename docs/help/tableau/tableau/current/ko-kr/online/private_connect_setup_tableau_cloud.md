---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95f67ea7764dcbe492d77c3a523dd505054e1b8f963b09325fc81d09a461a549
title: "아웃바운드 비공개 연결 설정: Tableau Cloud"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90bbb4e7713e82a167ff01c6fa0411e3dbf2dc19a53a182abd083f5ed635ac02
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 아웃바운드 비공개 연결 설정: Tableau Cloud

Cloud 관리자는 TCM(Tableau Cloud Manager)에서 비공개 연결을 생성, 편집 및 삭제할 수 있습니다. 또한 사이트에 비공개 연결을 할당하고 Creator 및 이를 지원하는 그룹에 연결 정보를 제공할 수 있습니다.

## 필수 요건

- **AWS 끝점 서비스와 AWS 호스팅 데이터 공급자가 설정되어 있어야 합니다.** AWS 및 AWS 호스팅 데이터 공급자 설정에 대한 자세한 내용은 [아웃바운드 비공개 연결 설정: AWS](https://help.tableau.com/current/online/ko-kr/private_connect_setup_aws.htm) 항목을 참조하십시오.
- TCM(Tableau Cloud Manager)을 사용할 수 있는 **Cloud 관리자**여야 합니다.
- **TCM 설정에 비공개 연결 탭이 표시되어 있어야 합니다.** 비공개 연결 탭은 Tableau Cloud에 Enterprise 또는 Tableau+ 라이선스 버전이 있고 비공개 연결 끝점 추가 기능 라이선스가 하나 이상 있는 경우에 표시됩니다.
- **TCM에는 사용 가능한 비공개 연결 용량이 표시됩니다.** 비공개 연결 표 위에는 용량이 X/Y로 표시되어 있으며, 여기서 X는 현재 비공개 연결 수이고 Y는 최대 수입니다. 사용 가능한 용량이 없는 경우 비공개 연결을 삭제하거나 Tableau 계정 관리자에게 추가 용량에 대해 문의하십시오.
- **AWS 끝점 서비스 이름을 알고 있어야 합니다.** 끝점 서비스 이름은 'com.amazonaws.vpce'로 시작하며 `com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0` 형식으로 표시됩니다. 끝점 서비스 이름을 직접 가져올 수도 있고, 타사를 통해 가져와야 할 수도 있습니다. 이는 데이터 공급자에 따라 다릅니다. 자세한 내용은 [아웃바운드 비공개 연결 설정: AWS](https://help.tableau.com/current/online/ko-kr/private_connect_setup_aws.htm) 아래에 있는 항목을 참조하십시오.
- **사용자 지정 주소로 연결할 때의 허용 여부 또는 요구 사항을 알고 있어야 합니다.** 자세한 내용은 [아웃바운드 비공개 연결 설정: AWS](https://help.tableau.com/current/online/ko-kr/private_connect_setup_aws.htm) 아래에 있는 항목을 참조하십시오.

### 비공개 연결 만들기

1. TCM(Tableau Cloud Manager)에 로그인합니다.
2. 설정으로 이동합니다.
3. 비공개 연결 탭을 선택합니다.
4. 만들기를 선택합니다.

비공개 연결 만들기 대화 상자에서:

1. 이름을 입력합니다. Cloud 관리자 및 사이트 관리자는 비공개 연결 이름을 볼 수 있습니다. 이름은 비공개 연결에 기능적 영향을 주지 않지만 관리자가 이 비공개 연결을 다른 연결과 구별하는 데 도움이 될 수 있습니다.
2. 선택적으로 설명을 입력합니다. Cloud 관리자 및 사이트 관리자는 비공개 연결 설명을 볼 수 있습니다. 이 설명은 비공개 연결에 기능적 영향을 주지 않지만 관리자가 비공개 연결을 서로 구분하는 데 도움이 될 수 있습니다.
3. 지역을 선택합니다. Tableau Cloud 사이트의 지역을 선택합니다. 지역은 AWS 끝점 서비스에서 주체로 허용되는 IAM ARN과 일치해야 합니다. Athena, Heroku Postgres 또는 Teradata Vantage Cloud에 대한 비공개 연결의 경우 Tableau Cloud 사이트와 AWS에서 호스팅되는 데이터 공급자는 동일한 AWS 지역에 있어야 합니다. Tableau Cloud 포드 및 연관된 지역이 포함된 테이블은 [Tableau Cloud의 IP 주소](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)를 참조하십시오.
4. AWS의 끝점 서비스 이름을 입력합니다. 끝점 서비스 이름은 'com.amazonaws.vpce'로 시작합니다.
5. 끝점 서비스에서 요구하거나 허용하는 경우 끝점 서비스의 사용자 지정 주소를 입력합니다. 이 필드에 사용자 지정 주소가 필요한지 또는 해당 옵션이 있는지를 확인하는 데 AWS 끝점 서비스를 관리하는 그룹의 도움을 받을 수 있습니다.
6. 만들기를 선택하여 비공개 연결을 만듭니다.

![비공개 연결 만들기 대화 상자](/tableau/current/ko-kr/online/ko-kr/Img/private_connect_create_private_connection.png)

새 비공개 연결은 비공개 연결 테이블에 추가되고 Allocating(할당 중) 상태에서 시작됩니다.

## 비공개 연결 상태

비공개 연결의 동작(...) 메뉴에서 동기화를 선택하여 비공개 연결 상태의 업데이트를 확인합니다.

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>상태</strong></td><td><strong>설명</strong></td><td><strong>다음 단계</strong></td></tr><tr><td>Allocating</td><td>비공개 연결이 프로비저닝되고 있습니다. 보류 중 상태이며, 이는 성공 또는 실패로 끝납니다.</td><td><span class="uicontrol">동작</span>(...) 메뉴에서 <span class="uicontrol">동기화</span>를 선택하여 상태가 변경될 때까지 몇 분 간격으로 업데이트된 상태를 확인합니다. Allocating(할당 중)에서 상태가 변경되지 않는 경우 Tableau Cloud 사이트와 끝점 서비스가 동일한 AWS 영역에 있는지 확인하십시오.</td></tr><tr><td>PendingAcceptance</td><td>AWS의 끝점 서비스에서 비공개 연결을 수락해야 하기 때문에 프로비저닝이 대기 중입니다.</td><td>AWS에서 연결을 수락합니다. 필요에 따라 수락이 필요하지 않도록 AWS에서 끝점 서비스를 구성합니다.</td></tr><tr><td>RejectedRemotely</td><td>AWS의 끝점 서비스에서 비공개 연결을 거부했습니다. 오류가 발생한 상태입니다.</td><td>끝점 서비스가 Tableau Cloud의 연결을 허용하도록 구성되어 있는지 확인합니다. IAM ARN이 AWS 끝점 서비스에서 허용된 주체인지 확인합니다.</td></tr><tr><td>Ready</td><td>프로비저닝이 완료되었으며 비공개 연결을 사이트에 할당할 수 있습니다.</td><td><span class="uicontrol">동작</span>(...) 메뉴에서 <span class="uicontrol">사이트에 할당</span>을 선택하여 사이트에 비공개 연결을 할당합니다. 비공개 연결이 사이트에 할당되면 사이트 관리자는 사이트 설정의 <span class="uicontrol">비공개 연결</span> 탭에서 이를 볼 수 있으며 Creator는 이를 사용하여 콘텐츠를 만들 수 있습니다.</td></tr><tr><td>Inactive</td><td>비공개 연결이 구성되었지만 비활성 상태입니다. Inactive(비활성) 상태가 된 지 30일이 지나면 비공개 연결이 삭제됩니다.</td><td>비공개 연결을 사용하지 않는 경우 삭제하거나, Inactive(비활성) 상태인 이유를 해결합니다.</td></tr></tbody></table>

![Cloud 관리자의 비공개 연결 테이블](/tableau/current/ko-kr/online/ko-kr/Img/private_connect_cloud_admin_private_connection_table.png)

## 사이트에 비공개 연결 할당

비공개 연결의 상태가 Ready(준비됨)이면 사이트에 할당할 수 있습니다. 비공개 연결이 사이트에 할당되면 사이트 관리자는 사이트 설정의 비공개 연결 탭에서 이를 볼 수 있으며 Creator는 이를 사용하여 통합 문서 및 데이터 원본을 만들 수 있습니다. 비공개 연결을 사용하는 데이터 트래픽은 공용 인터넷을 통과하지 않습니다.

사이트에 비공개 연결을 할당하려면 다음을 수행합니다.

1. 비공개 연결 목록에서 비공개 연결을 찾습니다.
2. 동작(...) 메뉴에서 사이트에 할당을 선택합니다.
3. 비공개 연결 할당을 변경하려면 사이트를 선택하거나 선택 취소합니다. 검색 표시줄을 사용하여 사이트를 검색하거나 테이블 머리글의 확인란을 선택하여 모든 사이트를 선택하거나 선택 취소할 수 있습니다. 할당 저장 단추의 숫자는 비공개 연결이 할당되는 총 사이트 수를 나타냅니다.
4. 할당 저장을 선택합니다.

## 비공개 연결 설명 편집

비공개 연결의 설명을 편집하려면 다음을 수행합니다.

1. 비공개 연결 목록에서 비공개 연결을 찾습니다.
2. 동작(...) 메뉴에서 설명 편집을 선택합니다.
3. 설명을 편집합니다.
4. 저장을 선택합니다.

설명은 비공개 연결에 기능적 영향을 주지 않지만 관리자가 비공개 연결을 서로 구분하는 데 도움이 될 수 있습니다.

## 비공개 연결 삭제

비공개 연결을 삭제하려면 다음을 수행합니다.

1. 비공개 연결 목록에서 비공개 연결을 찾습니다.
2. 동작(...) 메뉴에서 삭제를 선택합니다.
3. **비공개 연결 삭제** 대화 상자에서 삭제를 선택합니다.

삭제 동작은 실행 취소할 수 없습니다. 비공개 연결이 삭제되면 해당 비공개 연결을 사용하는 통합 문서 및 데이터 원본은 작동하지 않게 됩니다. 또한 모든 비공개 연결에는 생성 시 고유한 연결 주소가 할당되기 때문에 비공개 연결을 다시 만들어도 손상된 통합 문서와 데이터 원본이 확인되지 않습니다. 그러나 삭제된 비공개 연결과 다시 만들어진 비공개 연결이 모두 사용자 지정 주소를 사용하고 해당 주소가 동일한 경우, 비공개 연결을 삭제했다가 다시 만든 후에도 통합 문서 및 데이터 원본이 계속 작동합니다.