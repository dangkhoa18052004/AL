<?php
$connection = fsockopen("localhost", 993, $errno, $errstr, 10);
if (!$connection) {
    echo "ERROR: $errstr ($errno)";
} else {
    echo "IMAP OK";
}
?>