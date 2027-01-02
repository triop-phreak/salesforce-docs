---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85dab1c5f4a9e9fb21d430491fb71fdbbb3ce7607f348ac82ce17b74518a83ef
title: "마이그레이션 계획: 계획 옵션"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cmt-plan_options.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4fe1342e04f347562556f14c08ef243e5ced720520823fded284c8b425d267e
description: Configure Content Migration Tool plan options like extract refresh and version control.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 마이그레이션 계획: 계획 옵션

Tableau Content Migration Tool에서 마이그레이션 계획 작성의 마지막 단계는 계획 옵션을 구성하는 것입니다.

## 1단계: 옵션 구성

![새로 고침 추출, 오류 처리 및 일정 자동 생성을 포함한 계획 옵션 설정](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-options02.png)

Plan Name은 Content Migration Tool에 표시할 계획의 이름입니다. 사용자 식별 이름을 계획 이름으로 사용하는 것이 좋습니다.

다음은 사용 가능한 옵션입니다.

- Refresh Extracts After Migration: 선택한 경우 마이그레이션 중에 수정되었을 수 있는 데이터 추출이 Content Migration Tool에서 감지되면 마이그레이션 후 즉시 데이터 추출이 새로 고쳐집니다. 특정 추출을 제외하려면 Filter 링크를 클릭합니다. 자세한 내용은 아래에서 [추출 새로 고침 제외](#exclude-extract-refreshes)를 참조하십시오.
- Automatically create Extract Refresh Schedules that do not Exist: 존재하지 않는 대상 추출 일정을 자동으로 만듭니다. 선택하지 않으면 대상 서버에 존재하지 않는 원본 일정이 복사되지 않습니다.
- Continue Migration if Workbook or Data Source Fails: 이 확인란을 선택하면 통합 문서 또는 데이터 원본 마이그레이션 중에 오류가 발생해도 마이그레이션이 중지되지 않습니다. 오류가 기록되고 마이그레이션은 계속됩니다. 버전 제어 중에 오류가 발생하는 경우 항상 마이그레이션이 중지됩니다.
- Continue Migration if Permission or Ownership Mapping Fails(사용 권한 또는 소유권 매핑 실패 시 마이그레이션 계속): 선택하면 사용 권한 또는 소유권 복사 오류 시 마이그레이션이 중지되지 않습니다. 오류가 기록되고 마이그레이션은 계속됩니다.

### 추출 새로 고침 제외

마이그레이션 후 추출 새로 고침 옆의 필터를 클릭하여 자동으로 새로 고치지 않을 통합 문서 또는 게시된 데이터 원본을 선택할 수 있습니다. 화살표 단추를 선택하여 제외할 항목을 선택하고 OK를 클릭합니다.

![통합 문서와 게시된 데이터 원본을 보관하고 보관할 위치를 지정하는 버전 제어 기능입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-options-exclude-extract-refresh.png)

## 2단계: 버전 제어

이러한 옵션을 사용하면 대상 사이트의 기존 통합 문서가 마이그레이션된 통합 문서로 교체되어 손실되는 것을 방지할 수 있습니다.

![통합 문서와 게시된 데이터 원본을 보관하고 보관할 위치를 지정하는 버전 제어 기능입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-options-version-control.png)

Enable 을 선택하여 이전 버전의 콘텐츠를 저장합니다. 통합 문서 및/또는 게시된 데이터 원본을 아카이브하도록 선택할 수 있습니다. 버전 제어를 사용하도록 설정한 후에는 대상 사이트의 모든 프로젝트가 나열된 Archive To 메뉴에서 프로젝트를 선택해야 합니다. 버전이 지정된 콘텐츠를 저장할 개별 아카이브 프로젝트를 만드는 것이 좋습니다. 새로 고침 단추를 클릭하여 사이트에 추가되었거나 수정된 모든 프로젝트를 표시합니다.

## 3단계: 계획 저장

계획 옵션을 선택한 후 Save Plan을 클릭하여 이후에 사용할 수 있도록 계획을 저장합니다. 계획은 로컬 컴퓨터의 `Documents\Tableau Content Migration Tool Plans` 폴더에 저장됩니다.

## 4단계: 다음 단계로 계속

준비가 모두 끝나면 Verify & Run을 클릭하여 계획 수립 단계를 끝내고 계획을 실행할 준비를 합니다.

## 이 작업을 수행할 수 있는 사용자

Explorer 이상의 역할이 있는 Tableau 사이트 사용자. 콘텐츠를 마이그레이션하려면 통합 문서 및 원본 사이트에 대한 **보기** 및 **복사본 다운로드/저장** 기능과 대상 사이트의 대상 프로젝트에 대한 **보기** 및 **게시** 기능이 있어야 합니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm)을 참조하십시오.