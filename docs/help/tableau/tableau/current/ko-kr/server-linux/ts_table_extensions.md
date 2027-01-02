---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2245a7708f8073ad1a383d749d9e5b90ca9cfaa3f5ad87a4506ee7a938b6780
title: 테이블 확장 프로그램
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3e7cc713c958c8e1c7e15fcba1c7d26f38d4b0481099a43b7257a21f9da38d3
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 테이블 확장 프로그램

테이블 확장 프로그램을 사용하면 분석 확장 프로그램 스크립트가 있는 새 데이터 테이블을 만들 수 있습니다. 사용자 지정 TabPy 또는 Rserve 스크립트를 작성하고 필요에 따라 하나 이상의 입력 테이블을 추가할 수 있습니다. 테이블 확장 프로그램은 Tableau Cloud, Tableau Server 및 Tableau Desktop에서 지원됩니다. 이 문서에서는 Tableau Server에 대해 중점적으로 설명합니다.

**참고:** 통합 문서를 열거나 데이터 원본을 새로 고칠 때마다 데이터가 새로 고쳐집니다.

### 이점

신규 사용자와 숙련된 사용자 모두에게 적용되는 테이블 확장 프로그램 이점은 다음과 같습니다.

- 보다 빠른 데이터 처리
- 하위 코드 편집기
- [데이터에 질문(Ask Data)](https://help.tableau.com/current/server/ko-kr/ask_data.htm) 및 [데이터 설명](https://help.tableau.com/current/server/ko-kr/explain_data_basics.htm)과 통합
- TabPy 및 Rserve와 통합
- 결과를 사용하여 대시보드나 비주얼리제이션을 구성할 수 있습니다.

## 필수 요건

테이블 확장 프로그램을 사용하려면 먼저 다음 목록을 완료해야 합니다.

- 분석 확장 프로그램 구성
    - 분석 확장 프로그램 연결 구성에 대한 자세한 내용은 [분석 확장 프로그램에 대한 연결 구성](https://help.tableau.com/current/server/ko-kr/config_r_tabpy.htm)을 참조하십시오.
- 통합 문서 게시

## 테이블 확장 프로그램 만들기

새 테이블 확장 프로그램을 만들려면 다음 단계를 완료하십시오.

1. 게시된 통합 문서를 엽니다.

**참고:** 통합 문서를 게시해야 테이블 확장 프로그램을 추가할 수 있습니다.

3. **시트** 아래에서 **새 테이블 확장 프로그램**을 선택합니다.
    
    ![연결 메뉴](/tableau/current/ko-kr/server-linux/ko-kr/Img/new_table_extension.png)
4. (선택 사항) 시트를 테이블 확장 프로그램 패널로 끌어옵니다.
5. **연결 선택**에서 분석 확장 프로그램을 선택합니다.
    
    ![분석 확장 프로그램 드롭다운 메뉴](/tableau/current/ko-kr/server-linux/ko-kr/Img/choose_analytics_extension.png)
6. **스크립트**에서 스크립트를 입력합니다.
7. **적용**을 선택합니다.
8. **지금 업데이트**를 선택하면 결과가 **출력 테이블** 탭에 나타납니다.
    
    ![결과 출력 테이블](/tableau/current/ko-kr/server-linux/ko-kr/Img/table_extension_output_table.png)
9. **이름** 필드에 새 테이블 확장 프로그램의 고유한 이름을 입력합니다.
10. 시트 탭으로 이동하고 통합 문서를 게시하여 저장합니다.

**참고:** 입력 테이블을 편집할 경우 업데이트된 출력 테이블 데이터를 보거나 사용하려면 **적용**을 다시 눌러야 합니다.

> [!TIP]
> 
> **문제 해결 팁**: 테이블 확장 프로그램에 오류가 발생한 경우 **저장** 단추 옆에 있는 원형 **데이터** **원본** **새로 고침** 단추를 사용해 보십시오.

### **테이블 확장 프로그램과 분석 확장 프로그램 비교**

Tableau에는 이름에 "확장 프로그램"이 있는 몇 가지 기능이 있습니다. 이러한 제품 중 일부는 서로 관련이 없지만 테이블 확장 프로그램과 분석 확장 프로그램은 관련이 있습니다. 테이블 확장 프로그램 기능은 분석 확장 프로그램과의 연결을 통해 작동합니다. 각 기능을 살펴보겠습니다.

#### 테이블 확장 프로그램

테이블 확장 프로그램 기능을 사용하면 데이터 및 처리 스크립트를 분석 확장 프로그램으로 보내는 통합 문서 계산을 만들 수 있습니다. 반환된 결과는 데이터 원본 탭에 표로 표시되고 통합 문서에는 측정값 및 차원으로 표시됩니다.

#### 분석 확장 프로그램

분석 확장 프로그램 기능을 사용하면 Tableau 동적 계산을 Python과 같은 프로그래밍 언어, 외부 도구 및 외부 플랫폼으로 확장할 수 있습니다. 분석 확장 프로그램에 대한 연결을 만든 후에는 계산된 필드를 통해 외부 서버와 통신할 수 있습니다. 자세한 내용은 [분석 확장 프로그램에 대한 연결 구성](https://help.tableau.com/current/server/ko-kr/config_r_tabpy.htm)을 참조하십시오.