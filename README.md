Owl-idays 2026
==============

Source code and developer documentation for the [2026 reelyActive Owl-iday Special](https://www.reelyactive.com/owlidays/2026/) which features an open source "presents detection" system.  There are three hardware components to the system:
- Wireless Machine Vision using XIAO ESP32-S3 Sense
- BLE/WiFi Gateway using XIAO ESP32-C5
- Laptop running Pareto Anywhere open source IoT middleware

![2026 Owliday Special Architecture Overview](https://reelyactive.github.io/owlidays2026/images/architecture.png)


Wireless Machine Vision
-----------------------

The neural network and embedded software for the XIAO ESP32-S3 Sense is developed by [OpenTrion](https://opentrion.ca/) and documented on their Codeberg: [codeberg.org/opentrion/lucie](https://codeberg.org/opentrion/lucie)

Follow the detailed steps (in French) to program the XIAO ESP32-S3 (with OV3660 sensor).

![2026 Owliday Special XIAO ESP32-S3 Sense](https://reelyactive.github.io/owlidays2026/images/xiao-esp32-s3-sense.png)

The neural network is tuned to detect Mrs. Owliday, either on a computer display or a colour print of her likeness:

![Mrs. Owliday cutout](https://reelyactive.github.io/owlidays2026/images/mrs-owliday-cutout.png)


BLE/WiFi Gateway
----------------

The embedded software for the XIAO ESP32-C5 is a single file, written in MicroPython: [micropython/udp_raddec_forwarder.py](./micropython/udp_raddec_forwarder.py).  The program's function is simple.  It connects to a WiFi network and listens for Bluetooth Low Energy advertising packets.  Each packet is converted into a binary [raddec](https://github.com/reelyactive/raddec) and forwarded in a UDP packet over WiFi to the laptop.

![2026 Owliday Special XIAO ESP32-C5](https://reelyactive.github.io/owlidays2026/images/xiao-esp32-c5.png)

### Installing Micropython on XIAO ESP32-C5

Install [esptool](https://docs.espressif.com/projects/esptool/) (if it hasn't already been installed for programming the XIAO ESP32-S3 Sense).  For instance on modern Ubuntu distros, installation may be as simple as:

    pipx install esptool

Connect the XIAO ESP32-C5 to the computer via USB and confirm that it is connected and recognised:

    esptool chip-id

Once confirmed that the board is connected, erase the flash:

    esptool erase-flash

Download [MicroPython for the XIAO ESP32-C5](https://micropython.org/download/SEEED_XIAO_ESP32C5/) and write the image to the board as follows, using the corresponding version in the file name:

    esptool write-flash 0x2000 SEEED_XIAO_ESP32C5-20260824-v1.29.0.bin

Note that it is possible to run the code on other WiFi/BLE-capable ESP32 modules however, in this case, the MicroPython image and the start address (i.e. `0x2000`) are likely to change.

### Running the code on XIAO ESP32-C5

Install [mpremote](https://pypi.org/project/mpremote/) to facilitate running MicroPython code through a simple command-line interface.  For instance on modern Ubuntu distros, installation may be as simple as:

    pipx install mpremote

With the XIAO ESP32-C5 still connected to the computer via USB, confirm that it remains connectable (change the device path as required):

    mpremote connect /dev/ttyACM0

Once confirmed that MicroPython is connected, exit the shell (Ctrl-x).  It is now possible to run the code, but first, update the default parameters in the `micropython/udp_raddec_forwarder.py` file to match your network configuration:
- `WIFI_SSID`: "reelyActive"
- `WIFI_PASS`: "owl-in-one"
- `DEST_IP`: "10.0.50.101"

The `DEST_IP` is the IP address of your computer on the WiFi network (or that of the computer running Pareto Anywhere on the WiFi network).

Save the file and run the code with the command:

    mpremote run micropython/udp_raddec_forwarder.py

You should see `Happy Owl-idays 2026!` printed to the console, and the IP address of the device once it successfully connects to the WiFi network.

If you wish to have the code run every time the XIAO ESP32-C5 powers up or resets, write the file to the device as main.py and reset with the commands:

    mpremote cp micropython/udp_raddec_forwarder.py :main.py
    mpremote reset


Laptop
------

[Pareto Anywhere](https://www.reelyactive.com/pareto/anywhere/) can easily be run on the laptop (or other computer connected to the same WiFi network as the XIAO ESP32-C5) by following either of these tutorials:
- [Run Pareto Anywhere on a PC](https://reelyactive.github.io/diy/pareto-anywhere-pc/)
- [Run Pareto Anywhere using Docker Desktop](https://reelyactive.github.io/diy/pareto-anywhere-docker-desktop/)

Once installed and running, Pareto Anywhere will listen for UDP packets on port 50001, so the raddecs relayed by the XIAO ESP32-C5 should automatically be received and processed.  Browse to [localhost:3001](http://localhost:3001) where Pareto Anywhere is running to confirm via the Web Apps and/or APIs that data is indeed received.

![2026 Owliday Special Pareto Anywhere Apps](https://reelyactive.github.io/owlidays2026/images/pareto-anywhere-apps.png)

For a streamlined demo, continue running Pareto Anywhere on `localhost:3001` and browse to [reelyactive.github.io/owlidays2026](https://reelyactive.github.io/owlidays2026/) which will automatically connect and display the Mrs. Owliday counts, as well as the number of ambient devices and raddec/s stats.

![2026 Owliday Special Web App](https://reelyactive.github.io/owlidays2026/images/owlidays-2026-screenshot.png)

The web app source code can be found in the [gh-pages branch](https://github.com/reelyactive/owlidays2026/tree/gh-pages) of this repo, and information about the Digital Trust for Places and Routines (DTPR) iconography can be found at [dtpr.io](https://dtpr.io/).


Contributing
------------

Discover [how to contribute](CONTRIBUTING.md) to this open source project which upholds a standard [code of conduct](CODE_OF_CONDUCT.md).


Security
--------

Consult our [security policy](SECURITY.md) for best practices using this open source software and to report vulnerabilities.


License
-------

MIT License

Copyright (c) 2026 [reelyActive](https://www.reelyactive.com)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR 
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, 
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE 
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER 
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, 
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN 
THE SOFTWARE.