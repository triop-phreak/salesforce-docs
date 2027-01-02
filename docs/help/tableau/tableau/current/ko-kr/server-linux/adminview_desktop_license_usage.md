---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00e622765f4abab2ba13dc4b5a22b6a21d7319eda7d12dafa139a1ac2524d9ef
title: Tableau Desktop 라이선스 사용량
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_desktop_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_desktop_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a7b8a9cbdbeccefdd87f3245268a410711f65396635c1164c4ab0e1baf45bc9
description: Use the Desktop License Usage view to see who used Tableau Desktop licenses and which are idle.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop 라이선스 사용량

**참고:** 이 뷰는 서버 관리자만 사용할 수 있습니다.다중 사이트 배포의 서버 뷰에 액세스하려면 사이트 메뉴를 클릭한 다음 **모든 사이트 관리**를 선택합니다.관리 뷰 탐색 방법에 대한 자세한 내용은 [관리 뷰](https://help.tableau.com/current/server-linux/ko-kr/adminview.htm) 를 참조하십시오.

서버 관리자가 Tableau Desktop 라이선스 사용량 뷰를 사용하여 조직의 Tableau Desktop 라이선스 사용량 데이터를 확인할 수 있습니다.이를 통해 라이선스를 효율적으로 관리하고 라이선스 수가 많거나 적은지를 결정할 수 있습니다.이 뷰에서 다음과 같은 질문에 대한 답을 구할 수 있습니다.

- 회사에서 Tableau Desktop 라이선스를 사용하고 있는 사람은 누구입니까?
- 공유되거나 양도된 라이선스가 있습니까?
- 사용되어서는 안 되는 컴퓨터에서 사용되고 있는 라이선스가 있습니까?
- 특정 사용자가 자신의 라이선스를 사용하고 있습니까?
- 회사에서 사용되고 있는 라이선스의 유형은 무엇입니까?

**참고:** 라이선스 관련 데이터를 가져오려면 Tableau Server로 데이터를 전송하도록 각 Tableau Desktop의 복사본을 구성해야 합니다.이 구성은 설치 시점에 Tableau를 설치하고 구성하는 스크립트 처리나 타사 소프트웨어를 사용하거나 설치 후에 레지스트리 또는 속성 목록 파일을 수정하여 수행할 수 있습니다.자세한 내용은 [Tableau Desktop 라이선스 보고 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm)을 참조하십시오.  
  
라이선스 데이터를 보려면 Tableau Server에서 Tableau Desktop 라이선스 보고를 사용하도록 설정해야 합니다.자세한 내용은 [Tableau Desktop 라이선스 보고 사용 및 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm#enable)을 참조하십시오.

필터

- **제품 키**.문자열을 입력하여 제품 키에 해당 문자열이 포함된 라이선스만 표시하도록 대시보드를 필터링합니다.예를 들어 TDTD로 시작하는 라이선스만 표시하려면 TDTD를 입력하고 Return 키를 눌러 뷰를 필터링합니다.필터를 재설정하려면 문자열 다음에 있는 X를 클릭합니다.
- **동작**.이 필터를 사용하여 수행된 동작을 기반으로 대시보드에 표시되는 항목을 제어합니다.동작에는 **활성화**, 사용 및 반환(비활성화)이 있습니다.사용 동작을 선택하지 않으면 상단 막대 그래프에 아무것도 표시되지 않습니다.
- **부서**.이 필터를 사용하여 대시보드에 라이선스를 표시할 부서를 제어할 수 있습니다.이 필터는 Tableau Desktop을 등록할 때 지정한 부서 값을 기반으로 채워집니다.
- **기간 선택(일)**.이 슬라이더를 사용하여 대시보드에 정보를 표시할 기간(일)을 지정합니다.기본값은 183일입니다.

처음 세 필터의 필터 카드를 마우스오버하면 드롭다운 아이콘이 나타납니다.이 아이콘을 클릭하여 뷰에 필터와 일치하는 데이터를 포함할지(기본값), 아니면 필터와 일치하는 데이터를 제외할지를 지정합니다.

![값 포함 및 값 제외의 두 가지 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/filter_include_exclude.png)

## **지난 <nn>일간 Tableau를 사용한 사용자는 누구입니까?**

이 대시보드 영역에는 Tableau Desktop 라이선스 유형(영구 및 한시적)의 막대 그래프와 지정된 기간 동안 각 라이선스 유형을 사용한 사용자의 수가 표시됩니다.라이선스 유형을 마우스오버하면 라이선스 유형에 대한 설명이 표시됩니다.세그먼트를 클릭하면 해당 라이선스 유형만 표시되도록 대시보드에서 나머지 유형이 필터링됩니다.이 동작은 사용된 라이선스와 사용되지 않은 라이선스를 보여 주는 두 테이블을 모두 필터링합니다.예를 들어 해당 기간 동안 사용된 한시적 라이선스의 목록을 보려면 한시적 막대를 클릭하십시오."사용됨" 및 "사용되지 않음" 목록이 한시적 라이선스만 표시하도록 필터링됩니다.

막대 그래프 아래에 자세한 정보를 보여 주는 테이블이 표시됩니다.테이블의 각 행에는 오른쪽의 시간 표시줄 위에 동작이 마지막으로 실행된 시간을 보여 주는 동작 아이콘이 표시됩니다.

이메일이나 제품 키 같은 값을 선택하고 복사할 수 있는 형식으로 기초 데이터 목록을 표시하려면 라이선스 목록의 행을 클릭하고 데이터 보기 아이콘을 클릭하십시오.

![데이터 보기 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/view_data.png)

데이터가 요약 형식으로 표시됩니다.모든 데이터를 표시하려면 전체 데이터를 클릭하십시오.이 뷰에서 개별 값을 선택하여 복사하거나 데이터를 텍스트 파일로 다운로드할 수 있습니다.

## **지난 <nn>일간 사용되지 않은 라이선스는 무엇입니까?**

이 대시보드 영역에는 지정된 기간 동안 사용되지 않은 라이선스 목록이 표시됩니다.시간 표시줄에는 마지막 사용 날짜가 표시됩니다.마지막 사용 날짜 마크를 마우스오버하면 Tableau 복사본의 등록된 사용자를 비롯한 정보가 제공됩니다.