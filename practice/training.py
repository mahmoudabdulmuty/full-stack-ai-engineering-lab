my_note = {
    "action": "Sara — Send the floor plan",
    "action_deadline": "Friday",
    "note": "Desk colors — The team discussed them on Thursday.",
}

my_note_2 = {
    "action": "Sara — Send the floor plan",
    "action_deadline": "Thursday",
    "note": "Desk colors — The team discussed them on Thursday.",
}


def createResponse(note: str):
    if note["action_deadline"] == "Thursday":
        print("Passed")
    else:
        print("Not Passed")


# Not Passed
createResponse(my_note)
# Passed
createResponse(my_note_2)
