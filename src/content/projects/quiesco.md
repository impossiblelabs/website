---
title: "Quiesco"
description: "An open-source bedroom monitor for CO₂, temperature, humidity, light and noise"
seoTitle: "Quiesco: open-source bedroom CO₂ monitor"
seoDescription: "Quiesco is an open-source bedroom monitor for CO₂, temperature, humidity, light and noise, with an e-ink screen and Bluetooth sync. No Wi-Fi, no cloud."
group: "products"
order: 2
image: "../../assets/projects/quiesco.png"
imageAlt: "Drawing of the Quiesco monitor, its e-ink screen showing CO₂, temperature, humidity, light and noise"
background: "#fbfbfc"
tags: ["Open hardware IoT"]
website: "https://quiesco.rest"
github: "https://github.com/OxMarco/Quiesco"
---

**A pocket-sized monitor for the room you sleep in.**

Quiesco measures CO₂, temperature, humidity, light and noise, shows them on an
e-ink screen that reads from across the room, and syncs every night to your
phone over Bluetooth. There is no Wi-Fi, no cloud and no account: your data
stays yours.

![A Quiesco unit standing on a table, its e-ink screen showing CO₂, temperature, humidity, light and noise](../../assets/projects/quiesco-front.jpg)

## Made for the bedroom

Most air monitors watch the air, and little else, against office standards.
Light and noise matter just as much for a good night, so Quiesco measures all
of them and judges each one against a comfort band.

| When it says | You can |
|---|---|
| CO₂ is high | Open a window or run ventilation |
| Too warm or too cold | Adjust heating, cooling or bedding |
| Too dry or too damp | Humidify or dehumidify |
| Too much light | Close the blinds or wear a sleep mask |
| Too loud | Check the insulation or reach for earplugs |

## Open from the PCB to the app

The board, the case, the firmware and the companion app are all on
[GitHub](https://github.com/OxMarco/Quiesco). Build one from scratch, reflash it
from the Arduino IDE, or take it apart and make it your own.

- **Sensors.** Sensirion SCD41 for CO₂, Bosch BME280, Vishay VEML7700 and a Knowles microphone.
- **Brain.** Nordic nRF52840 with the Arduino bootloader and Bluetooth LE.
- **Screen.** 1.54″ e-ink, which holds its picture without power.
- **Case.** Two parts printed in black nylon, closed with four screws.

Build guides and more at [quiesco.rest](https://quiesco.rest).
