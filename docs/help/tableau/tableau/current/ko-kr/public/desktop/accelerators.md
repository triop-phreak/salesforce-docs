---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c34086257c2d1538e4ffa6a1af001c26f943485102cfd8ada3dbbd72923a502
title: 액셀러레이터를 사용하여 빠르게 데이터 시각화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/accelerators.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/accelerators.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fe3b638fb5b329abde6e8f9c37987ce8dd2ef8b65186ae011fcc767fe1c977f
description: Deploy pre-built Accelerator dashboard templates by mapping your own data sources to the existing structure.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 액셀러레이터를 사용하여 빠르게 데이터 시각화

Tableau 액셀러레이터는 미리 작성된 대시보드로, 데이터 분석을 빠르게 시작하는 데 도움이 되도록 설계되었습니다. 특정 산업 및 엔터프라이즈 응용 프로그램에 맞게 개발된 액셀러레이터는 사용자 고유의 데이터로 바꿀 수 있는 샘플 데이터로 구축되므로 최소한의 설정으로 인사이트를 얻을 수 있습니다.

![액셀러레이터의 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_example.png)

Salesforce Sales Cloud Pipeline 액셀러레이터

## 액셀러레이터를 찾을 수 있는 위치

[Tableau Exchange](https://exchange.tableau.com/ko-kr) 및 Tableau Desktop에서 전체 액셀러레이터에 액세스할 수 있습니다. 또한 Tableau Cloud에서 통합 문서를 만들 때 선택한 액셀러레이터를 사용할 수도 있습니다.

### Tableau Exchange 웹 사이트의 경우

1. Tableau Exchange 웹 사이트의 [액셀러레이터](https://exchange.tableau.com/ko-kr/accelerators) 페이지를 방문하십시오. 액셀러레이터는 관련 업종 및 연결된 데이터 유형을 기준으로 필터링하여 찾을 수 있습니다.
2. Tableau Exchange 웹 사이트에 로그인합니다. 계정이 없는 경우 계정을 하나 만드십시오.
3. 사용하려는 액셀러레이터를 찾으면 다운로드를 선택하여 TWBX 파일을 받습니다.
    
    액셀러레이터는 패키지 통합 문서이므로 Tableau Desktop에서 다운로드한 파일을 열거나 Tableau Cloud 또는 Tableau Server의 사이트에 업로드할 수 있습니다. 통합 문서 업로드에 대한 자세한 내용은 [Tableau 사이트에 통합 문서 업로드](https://help.tableau.com/current/pro/desktop/ko-kr/upload.htm)를 참조하십시오.

### Tableau Desktop의 경우

1. Tableau Desktop의 시작 페이지에서 추가 액셀러레이터를 선택합니다.
    
    ![시작 페이지의 액셀러레이터](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_desktop_more.png)
2. 이 목록에 있는 액셀러레이터는 Tableau Exchange 웹 사이트에 표시된 것과 동일하며 Tableau Desktop에서 벗어나지 않고도 액셀러레이터를 편리하게 열 수 있습니다.
3. 사용하려는 액셀러레이터를 찾으면 열기를 선택하여 작업을 시작합니다.

### Tableau Cloud의 경우

Tableau Cloud에서 통합 문서를 만들 때 사용할 수 있는 액셀러레이터 수는 제한되어 있습니다. 액셀러레이터는 Salesforce, ServiceNow ITSM, LinkedIn Sales Navigator, Marketo 및 Oracle Eloqua와 같은 클라우드 기반 데이터에 연결됩니다.

1. Tableau Cloud에서 Creator인 경우 홈 또는 탐색 페이지로 이동한 다음 새로 만들기 단추를 선택하고 통합 문서를 선택합니다.
    
    ![만들기 단추 옵션](/tableau/current/ko-kr/public/desktop/ko-kr/Img/jumpstarts_new_workbook.png)
    
    **참고**: 사이트 관리자도 홈 페이지의 액셀러레이터라는 섹션 아래에서 액셀러레이터에 액세스할 수 있습니다.
2. 데이터에 연결 창 맨 위에 있는 액셀러레이터를 선택하여 Tableau Cloud에 연결할 수 있는 액셀러레이터를 찾습니다.

Tableau Exchange의 추가 액셀러레이터를 Tableau Cloud에 업로드하여 Tableau Desktop에서와 같은 방식으로 사용할 수도 있습니다. 단, Tableau Cloud 지침 대신 Tableau Desktop 지침에 따라 데이터를 액셀러레이터로 가져올 수 있습니다.

## Tableau Exchange에서 액셀러레이터 사용

Tableau Exchange 웹 사이트에서 다운로드했거나 Tableau Desktop에서 연 액셀러레이터를 사용하려면 이 섹션의 지침을 따르십시오. Tableau Cloud에서 통합 문서를 만들 때 액셀러레이터를 사용하는 방법에 대한 자세한 내용은 [Tableau Cloud에서 직접 액셀러레이터 사용](#Create)을 참조하십시오.

### Tableau Desktop에서 액셀러레이터에 데이터 추가

#### 데이터 매퍼 사용

Tableau Desktop의 경우 2023.1에서 제한된 수의 액셀러레이터에 대해 데이터 매핑이 도입되었습니다.

2023.2부터 이제 데이터 매퍼를 이용하여 다음이 지원됩니다.

- 매퍼를 닫는 경우 선택한 내용을 저장하여 중단한 부분부터 다시 시작 가능
- 서로 다른 연결된 데이터 원본 간에 전환 가능
- 더 많은 액셀러레이터 지원

데이터 매퍼는 데이터에 연결하고 데이터의 필드를 액셀러레이터에 필요한 필드에 매핑하는 데 도움이 됩니다. 다운로드한 액셀러레이터가 데이터 매퍼를 지원하는 경우 시작하는 데 도움이 되는 메시지가 나타납니다. 데이터 매퍼를 지원하는 액셀러레이터를 찾으려면 [Tableau Exchange 웹 사이트](https://exchange.tableau.com/ko-kr/accelerators)에서 데이터 매핑 사용 필터를 선택하십시오.

데이터 매퍼를 지원하지 않는 액셀러레이터의 경우 다음 섹션의 지침에 따라 [수동으로 데이터 추가](#manual)하십시오.

이를 지원하는 액셀러레이터를 열면 데이터 매퍼가 열립니다.

1. 시작하기를 선택합니다.
    
    데이터 매퍼를 닫은 경우 데이터 메뉴에서 데이터 매퍼 열기를 선택하여 언제든지 다시 열 수 있습니다.
2. 이미 데이터에 연결한 경우 매핑에 사용할 데이터 원본을 선택합니다. 연결하지 않은 경우 데이터에 연결을 선택한 다음 액셀러레이터와 함께 사용할 파일 또는 클라우드 기반 데이터를 선택합니다.
3. 테이블이 2개 이상이고 게시되지 않은 데이터 원본의 경우 데이터를 캔버스에 추가해야 Tableau에서 필드에 액세스할 수 있습니다. 데이터를 설정하라는 메시지가 표시되면 하나 이상의 테이블 또는 시트를 데이터 원본 캔버스로 끌어옵니다. 추가한 데이터를 액셀러레이터에 매핑할 수 있게 됩니다.
    
    ![데이터 원본 캔버스](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_data_source.gif)
    
    데이터 원본 작성에 대한 자세한 내용은 [다중 테이블 데이터 분석을 위한 관계 사용](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_multitable_normalized.htm)을 참조하십시오.
4. 데이터를 추가하면 데이터 매퍼의 대상 열에 필드가 나타납니다. 데이터에서 각 액셀러레이터 필드(원본)에 대해 동일한 데이터 유형의 필드(대상)를 선택합니다. 필드를 마우스오버하면 필드 세부 정보가 표시됩니다.
    
    - 데이터의 필드가 잘못된 유형으로 표시되어 있는 경우 매핑이 가능하도록 [데이터 유형](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles_datatypes.htm)을 변경합니다.
    
    - 액셀러레이터로 가져오는 데이터 원본을 전환하려면 대상 뒤에 있는 데이터 원본 이름을 선택한 다음 연결된 다른 데이터 원본을 선택하거나 새 데이터 원본을 선택합니다. 데이터 원본을 전환하면 각 필드에 대해 선택한 내용이 모두 지워집니다.
    
    ![데이터 매퍼 선택 화면](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_mapper.png)
5. 데이터 매퍼의 왼쪽 아래에 있는 표시기는 할당된 필드의 수를 보여줍니다. 할당을 완료한 후 데이터 바꾸기를 선택합니다.
    
    매핑되지 않은 필드가 있으면 해당 필드를 사용하는 대시보드가 중단됩니다. 이는 데이터를 바꿀 때 액셀러레이터에서 모든 샘플 데이터가 제거되기 때문입니다.
6. 액셀러레이터의 샘플 데이터가 사용자의 데이터로 바뀝니다. 데이터 매퍼를 닫기 전에 대시보드를 확인하여 데이터가 예상한 대로 매핑되었는지 확인하십시오. 데이터 관련 문제가 보이면 변경하기를 선택하여 할당 페이지로 돌아갑니다. 조정한 다음 데이터를 다시 바꿉니다.

Tableau Desktop 2023.2부터 데이터 매퍼를 닫은 후 조정하려면 데이터 > 데이터 매퍼 열기를 선택하여 선택 내용을 구체화하면 됩니다. Tableau Desktop 2023.1에서는 선택 내용이 유지되지 않으므로, 데이터 매퍼를 다시 여는 경우 데이터 원본을 추가하고 각 필드에 대한 할당을 수행하는 프로세스를 반복해야 합니다.

#### 수동으로 데이터 추가

액셀러레이터에 데이터를 추가하는 방법에는 데이터 원본을 새 데이터 원본으로 바꾸거나(방법 1), 기존 데이터 원본에 새 연결을 추가(방법 2)하는 두 가지가 있습니다.

| 방법 1: 데이터 원본 바꾸기 | 방법 2: 새로운 연결 추가 |
| --- | --- |
| 두 개 이상의 테이블이 있는 데이터 원본에 사용할 수 있습니다. | 데이터 원본에 하나의 물리적 테이블만 있어야 합니다. |
| 필드명을 액셀러레이터와 일치하도록 변경할 수 있습니다. | 데이터 원본의 필드명은 액셀러레이터의 필드명과 일치해야 합니다. |
| 액셀러레이터의 폴더 구조는 유지되지 않습니다. | 폴더 구조가 유지되므로 구성된 액셀러레이터에 사용되는 필드가 유지됩니다. |

#### 방법 1: 데이터 원본 바꾸기

여러 테이블이 포함된 데이터 원본을 추가하는 경우 이 방법을 사용합니다.

1. Tableau Desktop에서 액셀러레이터를 연 상태에서 데이터 > 새 데이터 원본을 선택합니다.
    
    ![데이터 메뉴](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_new_datasource.png)
2. 사용할 데이터에 연결합니다. 자세한 내용은 [데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/basicconnectoverview.htm)을 참조하십시오. Salesforce 액셀러레이터를 사용 중인 경우 계정에서 API를 통해 Salesforce 인스턴스에 액세스할 수 있어야 합니다.
3. 데이터 원본 탭에서 테이블을 캔버스로 끌어와 새 데이터 원본을 작성합니다. 자세한 내용은 [다중 테이블 데이터 분석을 위한 관계 사용](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_multitable_normalized.htm)을 참조하십시오.
4. 대시보드를 연 다음 나열된 시트 중 하나의 ‘시트로 이동’ 아이콘을 선택합니다.
    
    ![시트로 이동 단추](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_go_to_sheet.png)
    
    이 단계는 대시보드 또는 스토리 탭이 아닌 워크시트에서만 데이터를 바꿀 수 있기 때문에 필요합니다. 통합 문서의 시트 유형에 대한 자세한 내용은 [통합 문서 및 시트](https://help.tableau.com/current/pro/desktop/ko-kr/environ_workbooksandsheets.htm)를 참조하십시오.
5. 데이터 > 데이터 원본 바꾸기를 선택합니다. 자세한 내용은 [데이터 원본 바꾸기](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_replace.htm)를 참조하십시오.
    
    ![데이터 메뉴](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_replace_datasource.png)
6. 교체에서 추가한 데이터 원본을 선택한 다음 확인을 선택합니다.
7. 데이터 패널에서 원래 데이터 원본을 마우스 오른쪽 단추로 클릭한 다음 닫기를 선택합니다. 자세한 내용은 [데이터 원본 닫기](https://help.tableau.com/current/pro/desktop/ko-kr/close_connection.htm)를 참조하십시오.
    
    ![데이터 원본 메뉴](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_datasource_close.png)

#### 끊어진 참조 수정

새 데이터 원본의 필드명이 원래의 데이터 원본과 같지 않으면 액셀러레이터의 일부가 비어 있게 됩니다. 끊어진 참조를 바꿔서 새 데이터 원본의 올바른 필드를 사용하도록 합니다.

1. 대시보드를 연 다음 나열된 시트 중 하나에 대한 ‘시트로 이동’ 아이콘을 선택합니다.
    
    ![시트로 이동 단추](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_go_to_sheet.png)
2. 데이터 패널에서 액셀러레이터의 필수 필드를 식별합니다. [Tableau Exchange](https://exchange.tableau.com/ko-kr)에서 액셀러레이터 페이지의 설명 섹션에 이러한 필드가 나열됩니다.
3. 빨간색 느낌표로 표시된 필드의 필드 참조를 바꿉니다.
    - 이렇게 하려면 필드명을 마우스 오른쪽 단추로 클릭하고 참조 바꾸기...를 선택합니다. 그런 다음 목록에서 올바른 필드명을 선택합니다.
    - 자세한 내용은 [필드 참조 바꾸기](https://help.tableau.com/current/pro/desktop/ko-kr/howto_connect.htm#replace-field-references)를 참조하십시오.
    
    ![끊어진 참조 표시기](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_broken_references.png)

#### 방법 2: 데이터 원본 편집

데이터 원본에 액셀러레이터의 물리적 테이블로 직접 바꿀 수 있는 물리적 테이블이 1개만 있는 경우 이 방법을 사용합니다.

1. Tableau Desktop에서 액셀러레이터를 연 상태에서 데이터 원본 탭을 선택합니다.
    
    ![데이터 원본 탭](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_datasource_tab.png)
2. 연결 옆에 있는 추가를 선택합니다. 사용할 데이터에 연결합니다. 자세한 내용은 [데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/basicconnectoverview.htm)을 참조하십시오.
    
    ![연결 추가](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_add_datasource.png)
3. 데이터 원본 캔버스에서 논리적 테이블을 두 번 클릭하여 물리적 테이블을 엽니다. 논리적 테이블 및 물리적 테이블에 대한 자세한 내용은 [데이터 모델의 계층](https://help.tableau.com/current/online/ko-kr/datasource_datamodel.htm#layers-of-the-data-model)을 참조하십시오.
    
    ![데이터 원본 논리적 테이블](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_table.png)
4. 샘플 데이터를 바꾸려면 추가한 데이터 원본의 테이블을 끌어와 기존 물리적 테이블에 놓습니다. 데이터 원본은 하나의 물리적 테이블이어야 합니다.
    
    ![새 테이블을 끌어와 물리적 테이블 바꾸기](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_table_replace.png)
5. 연결 아래에서 샘플 데이터에 대한 연결을 마우스 오른쪽 단추로 클릭한 다음 제거를 선택합니다.
    
    ![연결 제거](/tableau/current/ko-kr/public/desktop/ko-kr/Img/accelerator_connection_remove.png)

## Tableau Cloud에서 직접 액셀러레이터 사용

Tableau Cloud에서 통합 문서를 만들 때 사용할 수 있는 액셀러레이터 수는 제한되어 있습니다. 이러한 액셀러레이터에서는 데이터를 수동으로 추가하지 않고 클라우드 기반 데이터 원본에 직접 연결하라는 메시지가 표시됩니다.

1. Tableau Cloud에서 새 통합 문서를 만듭니다.
2. 데이터에 연결 창 맨 위에 있는 액셀러레이터를 선택합니다.
3. 미리 구축된 디자인 목록에서 필요한 데이터 원본 및 비즈니스 메트릭을 반영하는 옵션을 찾아 대시보드 사용을 선택합니다.
4. 통합 문서에 샘플 데이터가 표시되는 방식을 빠르게 보려면 로그인하지 않고 계속을 선택하거나 계속을 선택하여 데이터로 통합 문서를 만듭니다.
5. 통합 문서의 이름과 포함 프로젝트를 지정합니다.
6. 자신의 데이터를 사용하여 통합 문서를 만들도록 선택한 경우 데이터 원본에 연결합니다. Tableau가 데이터의 추출을 준비하는 동안 레이아웃을 탐색할 수 있도록 샘플 데이터가 표시됩니다.

**참고:** Tableau Exchange에서 액셀러레이터를 다운로드하여 Tableau Cloud에 업로드하는 경우 [Tableau Exchange에서 액셀러레이터 사용](#exchange)에 명시된 지침에 따라 데이터를 바꿔야 합니다.

## 동료와 액셀러레이터를 공유하도록 사용 권한 변경

기밀 데이터의 누출을 방지하기 위해 액셀러레이터의 통합 문서는 기본적으로 작성자와 관리자만 볼 수 있습니다. 동료와 액셀러레이터를 공유하려면 다음 단계를 따르십시오.

1. Tableau Cloud에서 액셀러레이터에 사용할 [통합 문서로 이동](https://help.tableau.com/current/pro/desktop/ko-kr/navigating.htm)합니다.
2. 통합 문서에서 동작 > 사용 권한을 선택합니다.
3. 대시보드를 볼 수 있게 하려는 모든 사용자 또는 그룹에 보기 사용 권한을 부여합니다. 자세한 내용은 Tableau Cloud 도움말에서 [사용 권한 편집](https://help.tableau.com/current/online/ko-kr/permissions.htm)을 참조하십시오.

## 샘플 데이터를 사용자 데이터로 바꾸기

대시보드에서 샘플 데이터를 사용하도록 선택한 경우 언제든지 샘플 데이터를 자신의 데이터로 바꿀 수 있습니다.

1. Tableau Cloud에서 액셀러레이터에 사용할 [통합 문서로 이동](https://help.tableau.com/current/pro/desktop/ko-kr/navigating.htm)합니다.
2. 데이터 원본 탭에서 데이터 원본을 선택합니다. 동작 메뉴에서 연결 편집을 선택합니다.
3. 인증의 경우 연결에 내장된 자격 증명을 선택하고 기존 사용자 계정을 선택하거나 새 계정을 추가합니다. 그런 다음 저장을 선택합니다.
4. 새로 고침 일정 탭에서 일정을 선택합니다. 동작 메뉴에서 지금 실행을 선택합니다.

## 필드명을 바꿔 회색으로 표시되는 뷰 수정

조직에서 클라우드 기반 시스템을 위해 데이터 구조를 사용자 지정한 경우 액셀러레이터에서 데이터를 로드한 후 이러한 변경 사항을 일치시켜야 할 수 있습니다. 예를 들어 조직에서 Salesforce “Account” 필드의 이름을 “Customer”로 바꾼 경우 아래와 같이 뷰가 회색으로 표시되지 않도록 액셀러레이터에서 해당하는 변경을 수행해야 합니다.

![회색으로 표시된 영업 실적 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/jumpstarts_grayed_out.png)

필드 참조를 바꿔 깨진 필드를 수정합니다.

1. 대시보드에서 편집을 선택합니다.
2. [회색으로 표시되는 시트로 직접 이동](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#environ_workbooksandsheets_sheets_hideshow.htm#Temporar)합니다.
3. 왼쪽에 있는 데이터 패널에서 필드명 옆에 있는 빨간색 느낌표(!)를 찾습니다. 이 표시는 조직이 다른 이름을 사용한다는 의미입니다.
4. 이러한 필드 각각을 마우스 오른쪽 단추로 클릭하고 참조 바꾸기...를 선택합니다. 그런 다음 목록에서 올바른 필드명을 선택합니다.
    
    ![측정값에서 확장된 상황에 맞는 메뉴로, 참조 바꾸기 옵션이 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/jumpstarts_replace_references.png)

## 기본 날짜 범위를 변경하여 빈 대시보드 수정

대시보드가 완전히 비어 있는 경우 원본 데이터의 날짜와 일치하지 않는 기본 날짜 범위가 원인일 수 있습니다.

1. [통합 문서를 다운로드](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#export.htm)한 다음 Tableau Desktop에서 엽니다.
2. 데이터 원본 탭을 선택합니다.
3. 왼쪽 위에서 데이터 원본 이름 옆에 있는 화살표를 선택하고 연결 편집을 선택합니다. 그런 다음 로그인합니다.
    
    ![연결에 대한 상황에 맞는 메뉴로, 연결 편집 옵션이 선택되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/jumpstarts_empty_connection.png)
4. 데이터의 날짜를 반영하는 날짜 범위를 지정하고 연결을 선택합니다.
5. 서버 > 데이터 원본 게시를 선택하여 Tableau Cloud에서 데이터 추출을 업데이트합니다.