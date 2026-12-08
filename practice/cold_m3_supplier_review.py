from csv import DictReader


def echo_review(prompt):
    return prompt


def load_suppliers(csv_path):
    with open(csv_path) as file:
        reader = DictReader(file)
        rows = list(reader)
        return rows


suppliers = load_suppliers("practice/data/cold-m3-supplier-reviews.csv")

# suppliers[0] will be the first dict in the list representing
# {
# "supplier_id": "S-410", "region":"Egypt", "risk_score": "82", "status": "open", "detail_file": "cold-m3-supplier-details/S-410.txt"
# }

# S-410
# S-412
selected_suppliers = []
for supplier in suppliers:
    score = int(supplier["risk_score"])
    status = supplier["status"]
    if score >= 75 and status == "open":
        selected_suppliers.append(supplier)


def read_detail(file_path):
    with open(file_path) as file:
        content = file.read()
        return content


responses = {}
for selected_supplier in selected_suppliers:
    selected_supplier_id = selected_supplier["supplier_id"]
    file_path = selected_supplier["detail_file"]
    detail_path = f"practice/data/{file_path}"
    detail_txt = read_detail(detail_path)
    prompt = (
        f"a short supplier review for this id {selected_supplier_id} and {detail_txt}"
    )
    response = echo_review(prompt)
    responses[selected_supplier_id] = response

report = ""
for key, value in responses.items():
    report += f"the supplier id {key} has this response {value} \n\n"
with open("practice/data/cold-m3-supplier-review-output.txt", "w") as file:
    file.write(report)
with open("practice/data/cold-m3-supplier-review-output.txt", "r") as file:
    print(file.read())

# - S-410 and S-412
# - 2 sections
# - the output files exists before and after
