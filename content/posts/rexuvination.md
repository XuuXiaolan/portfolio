+++
title = 'ReXuvination'
draft = false
+++

ReXuvination is my take on an optimisation mod for unity games.
It involves patching scripts that involve unity events such as OnTriggerEnter, OnTriggerStay and OnTriggerExit.
It patches the Awake and Start of those scripts to modify the Collider component data's Layer Exclude and Layer Include so that irrelevant colliders do not trigger said unity events for no reason.
This helps make less calls and improve unity performance fairly drastically and dynamically.