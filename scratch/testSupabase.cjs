const { createClient } = require('@supabase/supabase-js');

const url = 'https://aktuckcqpejcqqaogtao.supabase.co';
const key = 'sb_publishable_Nb-w1VJPc71KM7a3hEyd9w_8ytJ3m5K';
const supabase = createClient(url, key);

async function check() {
  console.log("Checking Supabase tables...");
  try {
    const { data: cases, error: caseErr } = await supabase.from('CaseMaster').select('*').limit(3);
    if (caseErr) {
      console.error("Error fetching CaseMaster:", caseErr.message);
    } else {
      console.log("Success! CaseMaster count:", cases?.length);
      console.log("Sample CaseMaster:", cases);
    }
  } catch (err) {
    console.error("Exceptions:", err.message);
  }
}

check();
